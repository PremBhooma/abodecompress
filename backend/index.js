// backend/index.js

// Load environment variables FIRST, before anything else
const envpath = require('dotenv')
envpath.config()

const express = require('express')
const path = require("path");
const bodyParser = require("body-parser");
const helmet = require("helmet");
const cors = require("cors");
const os = require('os');
const Papa = require('papaparse');
const fsSync = require("fs");
// const { exec } = require("child_process");
const fs = require("fs").promises;



// Determine log directory (same as where your database is stored)
const logDir = path.join(os.homedir(), "AppData", "Roaming", "abodegroupscrm", "logs");
if (!fsSync.existsSync(logDir)) {
  fsSync.mkdirSync(logDir, { recursive: true });
}

// Create a timestamped log file
const logFile = path.join(logDir, "backend.log");

// Store original console methods before overriding
const originalConsole = {
  log: console.log,
  error: console.error,
  warn: console.warn
};

// Redirect console logs
const logStream = fsSync.createWriteStream(logFile, { flags: "a" });
const log = (...args) => {
  const msg = args.map(a => (typeof a === "object" ? JSON.stringify(a) : a)).join(" ");
  logStream.write(`[${new Date().toISOString()}] ${msg}\n`);
  originalConsole.log(...args); // Use original console.log to avoid recursion
};

// Override console methods
console.log = log;
console.error = log;
console.warn = log;

log("🟢 Backend logging started...");


// ==================== 🟢 PERSISTENT STORAGE SETUP ====================

// 1️⃣ Get userData path from Electron (passed via environment variable)
// This ensures data persists across updates but is deleted on uninstall
const isDev = process.env.NODE_ENV === "development";
let userDataPath = process.env.ELECTRON_USER_DATA_PATH;
console.log("IS_DEV________________:", isDev)
console.log("ELECTRON_USER_DATA_PATH:", userDataPath)

if (!userDataPath) {
  if (isDev) {
    // Use persistent directory for development to match production behavior
    // This allows seamless testing of image uploads in development
    userDataPath = path.join(os.homedir(), "AppData", "Roaming", "abodegroupscrm");
    console.warn("⚠️ ELECTRON_USER_DATA_PATH not provided — using persistent directory for development:", userDataPath);
  } else {
    console.error("❌ ERROR: ELECTRON_USER_DATA_PATH not provided in production!");
    process.exit(1);
  }
}

// 2️⃣ Use the userData path directly (it already points to the app-specific directory)
// For example: C:\Users\<User>\AppData\Roaming\abodegroupscrm
const persistentDir = userDataPath;
if (!fsSync.existsSync(persistentDir)) {
  fsSync.mkdirSync(persistentDir, { recursive: true });
  console.log("✅ Created persistent data directory at:", persistentDir);
}

// 3️⃣ Setup persistent database path
const persistentDbPath = path.join(persistentDir, "database.sqlite");

// 4️⃣ Default packaged DB path (inside backend/prisma)
const defaultDbPath = path.join(__dirname, "prisma", "database.sqlite");

// 5️⃣ If the persistent DB doesn't exist, copy the default DB
if (!fsSync.existsSync(persistentDbPath)) {
  if (fsSync.existsSync(defaultDbPath)) {
    fsSync.copyFileSync(defaultDbPath, persistentDbPath);
    console.log("✅ Copied default database to persistent path");
    console.log("📋 Source:", defaultDbPath);
    console.log("📋 Destination:", persistentDbPath);
  } else {
    console.error("❌ Default database not found at:", defaultDbPath);
    console.log("🔍 Checking current directory contents:");
    console.log(fsSync.readdirSync(__dirname));
    console.log("🔍 Checking prisma directory contents:");
    const prismaDir = path.join(__dirname, "prisma");
    if (fsSync.existsSync(prismaDir)) {
      console.log(fsSync.readdirSync(prismaDir));
    } else {
      console.log("❌ Prisma directory not found");
    }
  }
} else {
  console.log("✅ Persistent database already exists at:", persistentDbPath);
}

// 6️⃣ Tell Prisma to use the persistent DB
process.env.DATABASE_URL = `file:${persistentDbPath}`;
console.log("✅ Using persistent DB at:", persistentDbPath);
console.log("📍 Full database path:", persistentDbPath);
console.log("📁 Persistent directory:", persistentDir);
console.log("🔗 DATABASE_URL set to:", process.env.DATABASE_URL);

// 7️⃣ Setup persistent uploads directory
const persistentUploadsDir = path.join(persistentDir, "uploads");
const defaultUploadsDir = path.join(__dirname, "uploads");

// Ensure persistent uploads directory exists
if (!fsSync.existsSync(persistentUploadsDir)) {
  fsSync.mkdirSync(persistentUploadsDir, { recursive: true });
  console.log("✅ Created persistent uploads directory");
}

// Copy existing uploads (only if it's the first run)
if (fsSync.existsSync(defaultUploadsDir)) {
  const existingFiles = fsSync.readdirSync(defaultUploadsDir);
  if (existingFiles.length > 0) {
    for (const file of existingFiles) {
      const src = path.join(defaultUploadsDir, file);
      const dest = path.join(persistentUploadsDir, file);
      if (!fsSync.existsSync(dest)) {
        try {
          fsSync.copyFileSync(src, dest);
        } catch (err) {
          console.error("⚠️ Failed to copy upload:", file, err);
        }
      }
    }
    console.log("✅ Copied initial uploads to persistent path");
  }
}



// ==================== 🟢 END PERSISTENT STORAGE SETUP ====================

// Make persistent uploads directory available globally
global.persistentUploadsDir = persistentUploadsDir;
global.persistentDir = persistentDir;
console.log("🌍 Global persistentUploadsDir set to:", global.persistentUploadsDir);
console.log("📁 All file uploads will now be saved to the persistent directory");
console.log("✅ File persistence fix applied - uploads will survive app updates");

const { PrismaClient } = require('./generated/prisma/client');

const prisma = new PrismaClient();
const app = express()

// app.use(compression());
console.log("🔗 Final DATABASE_URL before PrismaClient:", process.env.DATABASE_URL);


// 🧩 Automatically sync Prisma schema with persistent DB on startup
// (async () => {
//   try {
//     console.log("🧩 Checking Prisma schema consistency...");
//     exec("npx prisma db push", { cwd: path.join(__dirname) }, (error, stdout, stderr) => {
//       if (error) {
//         console.error("❌ Prisma db push failed:", error.message);
//       } else {
//         console.log("✅ Prisma schema synced with database successfully!");
//         if (stdout) console.log(stdout);
//         if (stderr) console.warn(stderr);
//       }
//     });
//   } catch (err) {
//     console.error("⚠️ Failed to sync Prisma schema on startup:", err.message);
//   }
// })();


const corsOptions = {
  origin: true,
  credentials: true,
  methods: 'GET, POST, PUT, DELETE, OPTIONS',
  allowedHeaders: 'Origin, X-Requested-With, Content-Type, Accept, Authorization',
  exposedHeaders: ['Content-Disposition']
}

app.use(cors(corsOptions));
app.use(helmet());                      // Add security headers
app.use(express.json());               // <-- Parse JSON body
app.use(express.urlencoded({ extended: true })); // <-- Optional: parse URL-encoded data


const authRoute = require("./routes/authRoute");
const generalRoute = require("./routes/generalRoute");
const employeeRoute = require("./routes/employeeRoute");
const settingsRoute = require('./routes/settingsRoute');
const customerRoute = require("./routes/customerRoute");
const projectRoute = require("./routes/projectRoute");
const flatRoute = require("./routes/flatRoute");
const payments = require("./routes/paymentRoute");
const flatdocuments = require("./routes/flatdocumentsRoute");
const customerdocuments = require("./routes/customerdocumentRoute");
const dashboardRoute = require("./routes/dashboardRoute");
const groupOwnerRoute = require("./routes/groupOwnerRoute");
const leadsRoute = require("./routes/leadsRoute");
const leaddocumentRoute = require("./routes/leaddocumentRoute");


// Auth router
app.use("/auth", authRoute);
app.use("/employee", employeeRoute);
app.use("/general", generalRoute);
app.use('/settings', settingsRoute);
app.use('/customer', customerRoute);
app.use('/project', projectRoute);
app.use('/flat', flatRoute);
app.use('/payments', payments);
app.use('/flatdocuments', flatdocuments);
app.use('/customerdocuments', customerdocuments);
app.use('/leaddocument', leaddocumentRoute);
app.use('/dashboard', dashboardRoute);
app.use('/groupowner', groupOwnerRoute);
app.use('/leads', leadsRoute);



// app.use("/uploads", express.static(path.join(__dirname, "uploads"), {
//   setHeaders: (res, path) => {
//     res.setHeader("Access-Control-Allow-Origin", "*");
//   },
// }))

app.use("/uploads", express.static(persistentUploadsDir, {
  setHeaders: (res, path) => {
    res.setHeader("Access-Control-Allow-Origin", "*");
  },
}));


app.get('/', (req, res) => {
  res.send('Welcome to the API')
})

app.use("/auth", authRoute);

// app.get("/impordata", async (res, req) => {
//   const csv_read_data = await fs.readFile(req.file.path, 'utf8');
// });

app.get('/impordata', async (req, res) => {
  try {
    // Read the CSV file
    const csvData = await fs.readFile('countriesnew.csv', 'utf8');

    // Parse CSV data with PapaParse
    const results = Papa.parse(csvData, {
      header: true,
      skipEmptyLines: true,
      dynamicTyping: false,
      transformHeader: (header) => header.trim().replace(/^"|"$/g, ''),
      transform: (value, header) => {
        let cleaned = value.trim().replace(/^"|"$/g, '');
        if (header === 'latitude' || header === 'longitude') {
          return cleaned === '' || isNaN(cleaned) ? null : parseFloat(cleaned);
        }
        return cleaned === '' ? null : cleaned;
      },
    });


    // Process and clean data
    const cleanedData = results.data.map((row) => ({
      id: parseInt(row['id'], 10) || null,
      name: row['name'] || null,
      iso3: row['iso3'] || null,
      iso2: row['iso2'] || null,
      phone_code: row['phone_code'] || null,
      currency: row['currency'] || null,
      currency_symbol: row['currency_symbol'] || null,
      latitude: row['latitude'],
      longitude: row['longitude'],
      flag: row['flag'] || null,
      timezone_name: row['timezone_name'] || null,
      timezone_utc: row['timezone_utc'] || null,
    }));

    // Filter out invalid rows
    const validData = cleanedData.filter(
      (row) =>
        row.id !== null &&
        !isNaN(row.id) &&
        row.name !== null &&
        row.iso3 !== null &&
        row.iso2 !== null
    );

    // Insert data into the database
    await prisma.country.createMany({
      data: validData,
      skipDuplicates: true,
    });

    // Send success response
    res.status(200).json({
      message: `Successfully imported ${validData.length} countries`,
      importedCount: validData.length,
    });
  } catch (error) {
    // Handle errors
    console.error('Error importing data:', error);
    res.status(500).json({ error: 'Failed to import data' });
  }
});

app.use((req, res, next) => {
  res.status(404).json({
    success: false,
    message: "Resource not found"
  })
})

// Get Local IP Address
const getLocalIP = () => {
  const networkInterfaces = os.networkInterfaces();
  for (let iface in networkInterfaces) {
    for (let i = 0; i < networkInterfaces[iface].length; i++) {
      const address = networkInterfaces[iface][i];
      if (address.family === 'IPv4' && !address.internal) {
        return address.address;
      }
    }
  }
};

const IP_ADDRESS = getLocalIP();
console.log('Local IP Address:', IP_ADDRESS);

const port = process.env.PORT || 5001;
// app.listen(port, () => {
//   console.log(`Backend server listening on port ${port}`);
// });

app.listen(port, "127.0.0.1", () => {
  console.log(`✅ Backend server running safely on ${port}`);
});
