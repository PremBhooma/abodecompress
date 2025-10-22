const { PrismaClient } = require('../generated/prisma/client');
const prisma = new PrismaClient();

const multiparty = require("multiparty");
const mysql = require('mysql2/promise');
const mysqldump = require('mysqldump');
const archiver = require('archiver');
const path = require('path');
const fs = require('fs');
const os = require('os');
const logger = require('../helper/logger');


const serializeInt = (obj) => {
    return JSON.parse(
        JSON.stringify(obj, (key, value) =>
            typeof value === "number" ? value.toString() : value
        )
    );
};

exports.getCountries = async (req, res) => {
    try {
        //connect Country model
        const country = await prisma.country.findMany();
        let data = [];
        if (country !== null) {
            country.map((country) => {
                data.push({
                    value: country.phone_code,
                    label: `+${country.phone_code}`
                });
            });
        }

        return res.status(200).json({
            status: 'success',
            countrydata: data
        });

    } catch (error) {
        logger.error(`Get Countries Error: ${error.message}, File: generalController-getCountries`);
        return res.status(500).json({
            status: 'error',
            message: `Internal server error`
        });
    }
}

exports.getCountriesNames = async (req, res) => {
    try {
        const country = await prisma.country.findMany();
        let data = [];
        if (country !== null) {
            country.map((country) => {
                data.push({
                    value: country?.id?.toString(),
                    label: country?.name
                });
            });
        }

        return res.status(200).json({
            status: 'success',
            countryNames: data
        });

    } catch (error) {
        logger.error(`Get Countries Names Error: ${error.message}, File: generalController-getCountriesNames`);
        return res.status(500).json({
            status: 'error',
            message: `Internal server error`
        });
    }
}


exports.getDataBackup = async (req, res) => {
    try {
        // Get current date in dd_mm_yyyy format
        const now = new Date();
        const dateString = `${String(now.getDate()).padStart(2, '0')}_${String(now.getMonth() + 1).padStart(2, '0')}_${now.getFullYear()}`;

        // Use system temp directory (works on Windows, Mac, Linux)
        const tempDir = os.tmpdir();

        const backupFile = `backup_${dateString}.sql`;
        const backupPath = path.join(tempDir, backupFile);

        // Create MySQL dump
        await mysqldump({
            connection: {
                host: process.env.DB_HOST,
                user: process.env.DB_USER,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
            },
            dumpToFile: backupPath
        });

        // Zip the SQL dump
        const zipFile = `backup_${dateString}.zip`;
        const zipPath = path.join(tempDir, zipFile);
        const output = fs.createWriteStream(zipPath);
        const archive = archiver('zip', { zlib: { level: 9 } });

        output.on('close', () => {
            fs.unlinkSync(backupPath); // delete SQL after zipping

            // Set headers for browser download
            res.setHeader('Content-Type', 'application/zip');
            res.setHeader('Content-Disposition', `attachment; filename="${zipFile}"`);
            res.sendFile(zipPath, (err) => {
                fs.unlinkSync(zipPath); // delete ZIP after sending
                if (err) console.error(err);
            });
        });

        archive.on('error', (err) => { throw err; });
        archive.pipe(output);
        archive.file(backupPath, { name: backupFile });
        archive.finalize();

    } catch (error) {
        logger.error(`Get Data Backup  Error: ${error.message}, File: generalController-getDataBackup`);
        res.status(500).json({
            status: 'error',
            message: 'Internal server error',
            error: error.message
        });
    }
};

exports.restoreDataBackup = async (req, res) => {
    const form = new multiparty.Form();

    form.parse(req, async (error, fields, files) => {
        if (error) {
            console.error("Error parsing form:", error);
            return res.status(500).json({
                status: "error",
                message: "Failed to parse form"
            });
        }

        const backupFile = files.file ? files.file[0] : null;
        if (!backupFile) {
            return res.status(400).json({
                status: "error",
                message: "No backup file uploaded"
            });
        }

        const tempFilePath = backupFile.path || backupFile.filepath;
        if (!tempFilePath || !fs.existsSync(tempFilePath)) {
            return res.status(400).json({
                status: "error",
                message: "File path missing or file not found"
            });
        }

        try {
            const sqlContent = fs.readFileSync(tempFilePath, "utf8");

            const connection = await mysql.createConnection({
                host: "localhost",
                user: "root",
                password: "", // XAMPP default
                database: "abodegroupsdb",
                multipleStatements: true
            });

            // 1. Disable foreign key checks
            await connection.query("SET FOREIGN_KEY_CHECKS = 0");

            // 2. Get all tables in the database
            const [tables] = await connection.query("SHOW TABLES");
            const tableKey = Object.keys(tables[0])[0];

            // 3. Drop all tables
            for (let row of tables) {
                const tableName = row[tableKey];
                await connection.query(`DROP TABLE IF EXISTS \`${tableName}\``);
            }

            // 4. Enable foreign key checks back
            await connection.query("SET FOREIGN_KEY_CHECKS = 1");

            // 5. Restore backup exactly as it is
            await connection.query(sqlContent);

            await connection.end();
            fs.unlinkSync(tempFilePath);

            return res.status(200).json({
                status: "success",
                message: "Database cleared and restored successfully."
            });
        } catch (err) {
            logger.error(`Restore Data Backup  Error: ${error.message}, File: generalController-restoreDataBackup`);
            return res.status(500).json({
                status: "error",
                message: "Failed to restore database",
                error: err.message
            });
        }
    });
};

exports.getBlockslist = async (req, res) => {
    const { flat_id, customer_id } = req.query;
    try {
        let whereCondition = {};

        if (flat_id) {
            const flat = await prisma.flat.findUnique({
                where: {
                    id: Number(flat_id)
                },
                select: {
                    block_id: true
                }
            });

            if (!flat || !flat.block_id) {
                return res.status(200).json({
                    status: "error",
                    message: "Flat not found or has no associated block"
                });
            }

            whereCondition.id = flat.block_id;
        }

        if (customer_id) {
            // Fetch all flats of that customer
            const flats = await prisma.flat.findMany({
                where: {
                    customer_id: Number(customer_id)
                },
                select: {
                    block_id: true
                }
            });

            const blockIds = flats
                .map(f => f.block_id)
                .filter(id => id !== null); // only valid block_ids

            if (blockIds.length === 0) {
                return res.status(200).json({
                    status: "success",
                    message: "No blocks found for this customer",
                    blocks: null
                });
            }

            whereCondition.id = { in: blockIds };
        }

        const blocks = await prisma.block.findMany({
            where: whereCondition,
            include: {
                flats: true
            }
        });

        const blockslist = blocks.map(block => ({
            label: block.block_name,
            value: block.id.toString(),
        }));

        return res.status(200).json({
            status: "success",
            message: "Blocks are fetched successfully",
            blocks: blockslist,
        });
    } catch (error) {
        logger.error(`Get Blocks List Error: ${error.message}, File: generalController-getBlockslist`);
        return res.status(500).json({
            status: "error",
            message: "Internal server error",
        });
    }
};

exports.getAllEmployees = async (req, res) => {
    const { assignEmployee } = req.query;
    try {
        const whereClause = {
            employee_status: "Active"
        };

        if (assignEmployee) {
            whereClause.id = {
                notIn: [Number(assignEmployee)]
            };
        }

        const employees = await prisma.employees.findMany({
            where: whereClause
        });

        const data = employees.map(employee => ({
            value: employee.id.toString(),
            label: employee.name
        }));

        return res.status(200).json({
            status: "success",
            message: "All Employees are fetched successfully",
            employees: data,
        });

    } catch (error) {
        logger.error(`getting error while fetching all employees Error: ${error.message}, File: generalController-getAllEmployees`);
        return res.status(500).json({
            status: 'error',
            message: `Internal server error`
        });
    }
}