const sqlite3 = require("sqlite3");
const { open } = require("sqlite");
const path = require("path");
const os = require("os");

/**
 * Get the persistent database path from environment
 */
function getPersistentDbPath() {
  // Extract the database path from DATABASE_URL environment variable
  // DATABASE_URL format: file:path/to/database.sqlite
  const dbUrl = process.env.DATABASE_URL;
  if (dbUrl && dbUrl.startsWith('file:')) {
    return dbUrl.replace('file:', '');
  }


  // Fallback to constructing the path manually
  const isDev = process.env.NODE_ENV === "development";
  let userDataPath = process.env.ELECTRON_USER_DATA_PATH;

  if (!userDataPath) {
    if (isDev) {
      userDataPath = path.join(os.homedir(), "AppData", "Roaming", "abodegroupscrm");
    } else {
      // throw new Error("ELECTRON_USER_DATA_PATH not provided");
      return path.resolve(__dirname, 'prisma', 'database.sqlite');
    }
  }

  return path.join(userDataPath, "database.sqlite");
}

// PROJECT INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO project (
    uuid, project_name, project_address
  ) VALUES
('ABODE27649','Abode Developers', 'Hyderabad')
`);

  console.log("✅ Project data inserted successfully");
})();

// ROLE INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO roles (
    name
  ) VALUES
('Super Admin'),
('Employee')
`);

  console.log("✅ Role data inserted successfully");
})();


// ================================================================================================

// ROLE PERMISSIONS INSERT CODE


(async () => {
  try {
    const db = await open({
      filename: getPersistentDbPath(),
      driver: sqlite3.Database,
    });

    const superAdminPermissions = {
      main_page: [
        "employee_page",
        "flats_page",
        "customers_page",
        "payments_page",
        "settings_page",
        "group_owner_default_page",
        "leads_page",
      ],
      employee_page: [
        "add_employee",
        "edit_employee",
        "delete_employee",
        "view_employee",
        "personalinfo_tab",
        "change_password_tab",
      ],
      customers_page: [
        "add_customer",
        "edit_customer",
        "view_single_customer",
        "delete_customer",
        "uploading_customer_image_in_single_customer",
        "other_info_single_customer",
        "flats_info_single_customer",
        "payments_info_single_customer",
        "documents_single_customer",
        "add_folder_in_document_in_customer",
        "upload_file_in_customer",
        "delete_folder_in_customer",
        "view_file_in_customer",
        "delete_file_in_customer",
        "notes_single_customer",
        "add_notes_single_customer",
        "activities_single_customer",
        "download_customer_excel",
        "upload_customer_excel",
        "export_customer_to_excel",
      ],
      leads_page: [
        "add_lead",
        "assign_bulk_leads_to_employee",
        "download_lead_template",
        "upload_bulk_leads",
        "edit_lead",
        "delete_lead",
        "transfer_lead",
        "assign_lead",
        "update_lead_stage",
        "convert_lead_to_customer",
        "lead_documents",
        "add_folder_in_document_in_lead",
        "upload_file_in_lead",
        "view_file_in_lead",
        "delete_file_in_lead",
        "delete_folder_in_lead",
        "lead_notes",
        "add_notes_in_lead",
        "view_lead",
      ],
      flats_page: [
        "add_flat",
        "assign_flat_to_customer",
        "edit_flat",
        "delete_flat",
        "view_flat",
        "edit_flat_image_single_flat",
        "flat_info_single_flat",
        "customer_flat_single_flat",
        "documents_single_flat",
        "add_folder_in_document_in_flat",
        "updload_file_in_flat",
        "delete_folder_in_flat",
        "view_file_in_flat",
        "delete_file_in_flat",
        "payments_single_flat",
        "notes_single_flat",
        "activities_single_flat",
        "download_flat_excel",
        "upload_flat_excel",
        "export_flat_to_excel",
        "upload_sale_deed_template",
        "download_sale_deed",
      ],
      payments_page: [
        "add_payment",
        "download_payment_template",
        "upload_bulk_payment",
        "view_payment",
        "edit_payment",
        "delete_payment",
        "view_single_payment",
        "download_payment_excel",
        "upload_payment_excel",
        "export_payment_to_excel",
        "print_all_payments",
        "print_single_payment",
      ],
      settings_page: [
        "company_info_tab",
        "update_company_info",
        "project_tab",
        "update_project_info",
        "blocks_tab",
        "add_block",
        "edit_block",
        "delete_block",
        "group_owner_tab",
        "backup_tab",
        "edit_group_owner",
        "add_group_owner",
        "amenities_tab",
        "add_amenities",
        "edit_amenities",
        "delete_amenities",
        "global_tab",
      ],
      group_owner_default_page: ["assign_group_owner_to_flat", "mortgage"],
    };

    const employeePermissions = {
      main_page: ["flats_page", "customers_page", "leads_page", "payments_page"],
      employee_page: [],
      customers_page: [
        "add_customer",
        "edit_customer",
        "view_single_customer",
        "delete_customer",
        "uploading_customer_image_in_single_customer",
        "other_info_single_customer",
        "flats_info_single_customer",
        "payments_info_single_customer",
        "documents_single_customer",
        "add_folder_in_document_in_customer",
        "upload_file_in_customer",
        "delete_folder_in_customer",
        "view_file_in_customer",
        "delete_file_in_customer",
        "notes_single_customer",
        "add_notes_single_customer",
        "activities_single_customer",
        "download_customer_excel",
        "upload_customer_excel",
        "export_customer_to_excel",
      ],
      leads_page: [
        "add_lead",
        "assign_bulk_leads_to_employee",
        "download_lead_template",
        "upload_bulk_leads",
        "view_lead",
        "edit_lead",
        "delete_lead",
        "transfer_lead",
        "assign_lead",
        "update_lead_stage",
        "convert_lead_to_customer",
        "lead_documents",
        "add_folder_in_document_in_lead",
        "upload_file_in_lead",
        "view_file_in_lead",
        "delete_file_in_lead",
        "delete_folder_in_lead",
        "lead_notes",
        "add_notes_in_lead",
      ],
      flats_page: [
        "add_flat",
        "assign_flat_to_customer",
        "edit_flat",
        "delete_flat",
        "view_flat",
        "edit_flat_image_single_flat",
        "flat_info_single_flat",
        "customer_flat_single_flat",
        "documents_single_flat",
        "add_folder_in_document_in_flat",
        "updload_file_in_flat",
        "delete_folder_in_flat",
        "view_file_in_flat",
        "delete_file_in_flat",
        "payments_single_flat",
        "notes_single_flat",
        "activities_single_flat",
        "download_flat_excel",
        "upload_flat_excel",
        "export_flat_to_excel",
        "upload_sale_deed_template",
        "download_sale_deed",
      ],
      payments_page: [
        "add_payment",
        "download_payment_excel",
        "upload_payment_excel",
        "export_payment_to_excel",
        "view_payment",
        "edit_payment",
        "delete_payment",
        "view_single_payment",
        "print_all_payments",
        "print_single_payment",
      ],
      settings_page: [],
      group_owner_default_page: [],
    };

    // Use ISO 8601 datetime format
    const timestamp = new Date().toISOString();

    // Insert using separate statements for better error handling
    await db.run(
      `INSERT OR REPLACE INTO role_permissions (role_id, permissions, created_at)
       VALUES (?, ?, ?)`,
      [1, JSON.stringify(superAdminPermissions), timestamp]
    );

    await db.run(
      `INSERT OR REPLACE INTO role_permissions (role_id, permissions, created_at)
       VALUES (?, ?, ?)`,
      [2, JSON.stringify(employeePermissions), timestamp]
    );

    console.log("✅ Role permissions inserted successfully");

    // await db.close();
  } catch (error) {
    console.error("❌ Error inserting role permissions:", error);
    // process.exit(1);
  }
})();

// ================================================================================================

// EMPLOYEE INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO employees (
    uuid, name, email, password, role_id
  ) VALUES
('ABODE4981421','Super Admin', 'superadmin@domain.com', '$2b$10$O0D9c1ABxH7X4/01L8ENU./8kd63j3zRJeuWM5TaXbEBURP6gwlhS', 1),
('ABODE4981422','Employee', 'employee@gmail.com', '$2b$10$K/ubXz34ffsxYIevw3ac7u04jsQhTReyNw3BuJHNQUyQeUGn6RGga', 2)
`);

  console.log("✅ Employee data inserted successfully");
})();

// ================================================================================================

// COUNTRY INSERT CODE

// Your country data array
const countries = [
  { id: 1, name: 'Afghanistan', iso3: 'AFG', iso2: 'AF', phone_code: '93', currency: 'AFN', currency_symbol: '؋', latitude: 33.0, longitude: 65.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/af.svg', timezone_name: 'Asia/Kabul', timezone_utc: 'UTC+04:30', created_at: new Date('2025-07-15 10:31:20') },
  { id: 2, name: 'Aland Islands', iso3: 'ALA', iso2: 'AX', phone_code: '358', currency: 'EUR', currency_symbol: '€', latitude: 60.116667, longitude: 19.9, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ax.svg', timezone_name: 'Europe/Mariehamn', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 3, name: 'Albania', iso3: 'ALB', iso2: 'AL', phone_code: '355', currency: 'ALL', currency_symbol: 'Lek', latitude: 41.0, longitude: 20.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/al.svg', timezone_name: 'Europe/Tirane', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 4, name: 'Algeria', iso3: 'DZA', iso2: 'DZ', phone_code: '213', currency: 'DZD', currency_symbol: 'دج', latitude: 28.0, longitude: 3.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/dz.svg', timezone_name: 'Africa/Algiers', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 5, name: 'American Samoa', iso3: 'ASM', iso2: 'AS', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: -14.333333, longitude: -99.999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/as.svg', timezone_name: 'Pacific/Pago_Pago', timezone_utc: 'UTC-11:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 6, name: 'Andorra', iso3: 'AND', iso2: 'AD', phone_code: '376', currency: 'EUR', currency_symbol: '€', latitude: 42.5, longitude: 1.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ad.svg', timezone_name: 'Europe/Andorra', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 7, name: 'Angola', iso3: 'AGO', iso2: 'AO', phone_code: '244', currency: 'AOA', currency_symbol: 'Kz', latitude: -12.5, longitude: 18.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ao.svg', timezone_name: 'Africa/Luanda', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 8, name: 'Anguilla', iso3: 'AIA', iso2: 'AI', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 18.25, longitude: -63.166666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ai.svg', timezone_name: 'America/Anguilla', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 9, name: 'Antarctica', iso3: 'ATA', iso2: 'AQ', phone_code: '672', currency: 'AQD', currency_symbol: '$', latitude: -74.65, longitude: 4.48, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/aq.svg', timezone_name: 'Antarctica/Casey', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 10, name: 'Antigua And Barbuda', iso3: 'ATG', iso2: 'AG', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 17.05, longitude: -61.8, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ag.svg', timezone_name: 'America/Antigua', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 11, name: 'Argentina', iso3: 'ARG', iso2: 'AR', phone_code: '54', currency: 'ARS', currency_symbol: '$', latitude: -34.0, longitude: -64.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ar.svg', timezone_name: 'America/Argentina/Buenos_Aires', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 12, name: 'Armenia', iso3: 'ARM', iso2: 'AM', phone_code: '374', currency: 'AMD', currency_symbol: 'Դ', latitude: 40.0, longitude: 45.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/am.svg', timezone_name: 'Asia/Yerevan', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 13, name: 'Aruba', iso3: 'ABW', iso2: 'AW', phone_code: '297', currency: 'AWG', currency_symbol: 'ƒ', latitude: 12.5, longitude: -69.966666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/aw.svg', timezone_name: 'America/Aruba', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 14, name: 'Australia', iso3: 'AUS', iso2: 'AU', phone_code: '61', currency: 'AUD', currency_symbol: '$', latitude: -27.0, longitude: 99.999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/au.svg', timezone_name: 'Antarctica/Macquarie', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 15, name: 'Austria', iso3: 'AUT', iso2: 'AT', phone_code: '43', currency: 'EUR', currency_symbol: '€', latitude: 47.33333333, longitude: 13.33333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/at.svg', timezone_name: 'Europe/Vienna', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 16, name: 'Azerbaijan', iso3: 'AZE', iso2: 'AZ', phone_code: '994', currency: 'AZN', currency_symbol: 'ман', latitude: 40.5, longitude: 47.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/az.svg', timezone_name: 'Asia/Baku', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 17, name: 'The Bahamas', iso3: 'BHS', iso2: 'BS', phone_code: '1', currency: 'BSD', currency_symbol: 'B$', latitude: 24.25, longitude: -76.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bs.svg', timezone_name: 'America/Nassau', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 18, name: 'Bahrain', iso3: 'BHR', iso2: 'BH', phone_code: '973', currency: 'BHD', currency_symbol: '.د.ب', latitude: 26.0, longitude: 50.55, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bh.svg', timezone_name: 'Asia/Bahrain', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 19, name: 'Bangladesh', iso3: 'BGD', iso2: 'BD', phone_code: '880', currency: 'BDT', currency_symbol: '৳', latitude: 24.0, longitude: 90.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bd.svg', timezone_name: 'Asia/Dhaka', timezone_utc: 'UTC+06:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 20, name: 'Barbados', iso3: 'BRB', iso2: 'BB', phone_code: '1', currency: 'BBD', currency_symbol: '$', latitude: 13.16666666, longitude: -59.53333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bb.svg', timezone_name: 'America/Barbados', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 21, name: 'Belarus', iso3: 'BLR', iso2: 'BY', phone_code: '375', currency: 'BYN', currency_symbol: 'p.', latitude: 53.0, longitude: 28.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/by.svg', timezone_name: 'Europe/Minsk', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 22, name: 'Belgium', iso3: 'BEL', iso2: 'BE', phone_code: '32', currency: 'EUR', currency_symbol: '€', latitude: 50.83333333, longitude: 4.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/be.svg', timezone_name: 'Europe/Brussels', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 23, name: 'Belize', iso3: 'BLZ', iso2: 'BZ', phone_code: '501', currency: 'BZD', currency_symbol: 'BZ$', latitude: 17.25, longitude: -88.75, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bz.svg', timezone_name: 'America/Belize', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 24, name: 'Benin', iso3: 'BEN', iso2: 'BJ', phone_code: '229', currency: 'XOF', currency_symbol: 'CFA', latitude: 9.5, longitude: 2.25, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bj.svg', timezone_name: 'Africa/Porto-Novo', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 25, name: 'Bermuda', iso3: 'BMU', iso2: 'BM', phone_code: '1', currency: 'BMD', currency_symbol: '$', latitude: 32.33333333, longitude: -64.75, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bm.svg', timezone_name: 'Atlantic/Bermuda', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 26, name: 'Bhutan', iso3: 'BTN', iso2: 'BT', phone_code: '975', currency: 'BTN', currency_symbol: 'BTN', latitude: 27.5, longitude: 90.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bt.svg', timezone_name: 'Asia/Thimphu', timezone_utc: 'UTC+06:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 27, name: 'Bolivia', iso3: 'BOL', iso2: 'BO', phone_code: '591', currency: 'BOB', currency_symbol: '$b', latitude: -17.0, longitude: -65.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bo.svg', timezone_name: 'America/La_Paz', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 28, name: 'Bosnia and Herzegovina', iso3: 'BIH', iso2: 'BA', phone_code: '387', currency: 'BAM', currency_symbol: 'KM', latitude: 44.0, longitude: 18.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ba.svg', timezone_name: 'Europe/Sarajevo', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 29, name: 'Botswana', iso3: 'BWA', iso2: 'BW', phone_code: '267', currency: 'BWP', currency_symbol: 'P', latitude: -22.0, longitude: 24.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bw.svg', timezone_name: 'Africa/Gaborone', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 30, name: 'Bouvet Island', iso3: 'BVT', iso2: 'BV', phone_code: '55', currency: 'NOK', currency_symbol: 'kr', latitude: -54.43333333, longitude: 3.4, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bv.svg', timezone_name: 'Europe/Oslo', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 31, name: 'Brazil', iso3: 'BRA', iso2: 'BR', phone_code: '55', currency: 'BRL', currency_symbol: 'R$', latitude: -10.0, longitude: -55.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/br.svg', timezone_name: 'America/Araguaina', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 32, name: 'British Indian Ocean Territory', iso3: 'IOT', iso2: 'IO', phone_code: '246', currency: 'USD', currency_symbol: '$', latitude: -6.0, longitude: 71.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/io.svg', timezone_name: 'Indian/Chagos', timezone_utc: 'UTC+06:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 33, name: 'Brunei', iso3: 'BRN', iso2: 'BN', phone_code: '673', currency: 'BND', currency_symbol: '$', latitude: 4.5, longitude: 99.999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bn.svg', timezone_name: 'Asia/Brunei', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 34, name: 'Bulgaria', iso3: 'BGR', iso2: 'BG', phone_code: '359', currency: 'BGN', currency_symbol: 'лв', latitude: 43.0, longitude: 25.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bg.svg', timezone_name: 'Europe/Sofia', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 35, name: 'Burkina Faso', iso3: 'BFA', iso2: 'BF', phone_code: '226', currency: 'XOF', currency_symbol: 'CFA', latitude: 13.0, longitude: -2.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bf.svg', timezone_name: 'Africa/Ouagadougou', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 36, name: 'Burundi', iso3: 'BDI', iso2: 'BI', phone_code: '257', currency: 'BIF', currency_symbol: 'FBu', latitude: -3.5, longitude: 30.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bi.svg', timezone_name: 'Africa/Bujumbura', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 37, name: 'Cambodia', iso3: 'KHM', iso2: 'KH', phone_code: '855', currency: 'KHR', currency_symbol: '៛', latitude: 13.0, longitude: 99.999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kh.svg', timezone_name: 'Asia/Phnom_Penh', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 38, name: 'Cameroon', iso3: 'CMR', iso2: 'CM', phone_code: '237', currency: 'XAF', currency_symbol: 'XAF', latitude: 6.0, longitude: 12.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cm.svg', timezone_name: 'Africa/Douala', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 39, name: 'Canada', iso3: 'CAN', iso2: 'CA', phone_code: '1', currency: 'CAD', currency_symbol: '$', latitude: 60.0, longitude: -95.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ca.svg', timezone_name: 'America/Atikokan', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 40, name: 'Cape Verde', iso3: 'CPV', iso2: 'CV', phone_code: '238', currency: 'CVE', currency_symbol: 'CVE', latitude: 16.0, longitude: -24.0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cv.svg', timezone_name: 'Atlantic/Cape_Verde', timezone_utc: 'UTC-01:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 41, name: 'Cayman Islands', iso3: 'CYM', iso2: 'KY', phone_code: '1', currency: 'KYD', currency_symbol: 'KYD', latitude: 19.5, longitude: -80.5, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ky.svg', timezone_name: 'America/Cayman', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20') },
  { id: 42, name: 'Central African Republic', iso3: 'CAF', iso2: 'CF', phone_code: '236', currency: 'XAF', currency_symbol: 'FCFA', latitude: 7.00000000, longitude: 21.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cf.svg', timezone_name: 'Africa/Bangui', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 43, name: 'Chad', iso3: 'TCD', iso2: 'TD', phone_code: '235', currency: 'XAF', currency_symbol: 'FCFA', latitude: 15.00000000, longitude: 19.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/td.svg', timezone_name: 'Africa/Ndjamena', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 44, name: 'Chile', iso3: 'CHL', iso2: 'CL', phone_code: '56', currency: 'CLP', currency_symbol: '$', latitude: -30.00000000, longitude: -71.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cl.svg', timezone_name: 'America/Punta_Arenas', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 45, name: 'China', iso3: 'CHN', iso2: 'CN', phone_code: '86', currency: 'CNY', currency_symbol: '¥', latitude: 35.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cn.svg', timezone_name: 'Asia/Shanghai', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 46, name: 'Christmas Island', iso3: 'CXR', iso2: 'CX', phone_code: '61', currency: 'AUD', currency_symbol: 'AU$', latitude: -10.50000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cx.svg', timezone_name: 'Indian/Christmas', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 47, name: 'Cocos (Keeling) Islands', iso3: 'CCK', iso2: 'CC', phone_code: '61', currency: 'AUD', currency_symbol: 'AU$', latitude: -12.50000000, longitude: 96.83333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cc.svg', timezone_name: 'Indian/Cocos', timezone_utc: 'UTC+06:30', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 48, name: 'Colombia', iso3: 'COL', iso2: 'CO', phone_code: '57', currency: 'COP', currency_symbol: '$', latitude: 4.00000000, longitude: -72.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/co.svg', timezone_name: 'America/Bogota', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 49, name: 'Comoros', iso3: 'COM', iso2: 'KM', phone_code: '269', currency: 'KMF', currency_symbol: 'CF', latitude: -12.16666666, longitude: 44.25000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/km.svg', timezone_name: 'Indian/Comoro', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 50, name: 'Congo', iso3: 'COG', iso2: 'CG', phone_code: '242', currency: 'XAF', currency_symbol: 'FC', latitude: -1.00000000, longitude: 15.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cg.svg', timezone_name: 'Africa/Brazzaville', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 51, name: 'Democratic Republic of the Congo', iso3: 'COD', iso2: 'CD', phone_code: '243', currency: 'CDF', currency_symbol: 'FC', latitude: 0.00000000, longitude: 25.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cd.svg', timezone_name: 'Africa/Kinshasa', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 52, name: 'Cook Islands', iso3: 'COK', iso2: 'CK', phone_code: '682', currency: 'NZD', currency_symbol: 'NZ$', latitude: -21.23333333, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ck.svg', timezone_name: 'Pacific/Rarotonga', timezone_utc: 'UTC-10:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 53, name: 'Costa Rica', iso3: 'CRI', iso2: 'CR', phone_code: '506', currency: 'CRC', currency_symbol: '₡', latitude: 10.00000000, longitude: -84.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cr.svg', timezone_name: 'America/Costa_Rica', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 54, name: 'Cote D Ivoire (Ivory Coast)', iso3: 'CIV', iso2: 'CI', phone_code: '225', currency: 'XOF', currency_symbol: 'CFA', latitude: 8.00000000, longitude: -5.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ci.svg', timezone_name: 'Africa/Abidjan', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 55, name: 'Croatia', iso3: 'HRV', iso2: 'HR', phone_code: '385', currency: 'HRK', currency_symbol: 'kn', latitude: 45.16666666, longitude: 15.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/hr.svg', timezone_name: 'Europe/Zagreb', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 56, name: 'Cuba', iso3: 'CUB', iso2: 'CU', phone_code: '53', currency: 'CUP', currency_symbol: '₱', latitude: 21.50000000, longitude: -80.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cu.svg', timezone_name: 'America/Havana', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 57, name: 'Cyprus', iso3: 'CYP', iso2: 'CY', phone_code: '357', currency: 'EUR', currency_symbol: '€', latitude: 35.00000000, longitude: 33.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cy.svg', timezone_name: 'Asia/Famagusta', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 58, name: 'Czech Republic', iso3: 'CZE', iso2: 'CZ', phone_code: '420', currency: 'CZK', currency_symbol: 'Kč', latitude: 49.75000000, longitude: 15.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cz.svg', timezone_name: 'Europe/Prague', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 59, name: 'Denmark', iso3: 'DNK', iso2: 'DK', phone_code: '45', currency: 'DKK', currency_symbol: 'kr', latitude: 56.00000000, longitude: 10.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/dk.svg', timezone_name: 'Europe/Copenhagen', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 60, name: 'Djibouti', iso3: 'DJI', iso2: 'DJ', phone_code: '253', currency: 'DJF', currency_symbol: 'Fdj', latitude: 11.50000000, longitude: 43.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/dj.svg', timezone_name: 'Africa/Djibouti', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 61, name: 'Dominica', iso3: 'DMA', iso2: 'DM', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 15.41666666, longitude: -61.33333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/dm.svg', timezone_name: 'America/Dominica', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 62, name: 'Dominican Republic', iso3: 'DOM', iso2: 'DO', phone_code: '1', currency: 'DOP', currency_symbol: 'RD$', latitude: 19.00000000, longitude: -70.66666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/do.svg', timezone_name: 'America/Santo_Domingo', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 63, name: 'East Timor', iso3: 'TLS', iso2: 'TL', phone_code: '670', currency: 'USD', currency_symbol: '$', latitude: -8.83333333, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tl.svg', timezone_name: 'Asia/Dili', timezone_utc: 'UTC+09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 64, name: 'Ecuador', iso3: 'ECU', iso2: 'EC', phone_code: '593', currency: 'USD', currency_symbol: '$', latitude: -2.00000000, longitude: -77.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ec.svg', timezone_name: 'America/Guayaquil', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 65, name: 'Egypt', iso3: 'EGY', iso2: 'EG', phone_code: '20', currency: 'EGP', currency_symbol: '£', latitude: 27.00000000, longitude: 30.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/eg.svg', timezone_name: 'Africa/Cairo', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 66, name: 'El Salvador', iso3: 'SLV', iso2: 'SV', phone_code: '503', currency: 'USD', currency_symbol: '$', latitude: 13.83333333, longitude: -88.91666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sv.svg', timezone_name: 'America/El_Salvador', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 67, name: 'Equatorial Guinea', iso3: 'GNQ', iso2: 'GQ', phone_code: '240', currency: 'XAF', currency_symbol: 'XAF', latitude: 2.00000000, longitude: 10.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gq.svg', timezone_name: 'Africa/Malabo', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 68, name: 'Eritrea', iso3: 'ERI', iso2: 'ER', phone_code: '291', currency: 'ERN', currency_symbol: 'Nfk', latitude: 15.00000000, longitude: 39.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/er.svg', timezone_name: 'Africa/Asmara', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 69, name: 'Estonia', iso3: 'EST', iso2: 'EE', phone_code: '372', currency: 'EUR', currency_symbol: 'kr', latitude: 59.00000000, longitude: 26.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ee.svg', timezone_name: 'Europe/Tallinn', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 70, name: 'Ethiopia', iso3: 'ETH', iso2: 'ET', phone_code: '251', currency: 'ETB', currency_symbol: 'Br', latitude: 8.00000000, longitude: 38.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/et.svg', timezone_name: 'Africa/Addis_Ababa', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 71, name: 'Falkland Islands', iso3: 'FLK', iso2: 'FK', phone_code: '500', currency: 'FKP', currency_symbol: '£', latitude: -51.75000000, longitude: -59.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fk.svg', timezone_name: 'Atlantic/Stanley', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 72, name: 'Faroe Islands', iso3: 'FRO', iso2: 'FO', phone_code: '298', currency: 'DKK', currency_symbol: 'kr', latitude: 62.00000000, longitude: -7.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fo.svg', timezone_name: 'Atlantic/Faroe', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 73, name: 'Fiji Islands', iso3: 'FJI', iso2: 'FJ', phone_code: '679', currency: 'FJD', currency_symbol: 'FJ$', latitude: -18.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fj.svg', timezone_name: 'Pacific/Fiji', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 74, name: 'Finland', iso3: 'FIN', iso2: 'FI', phone_code: '358', currency: 'EUR', currency_symbol: '€', latitude: 64.00000000, longitude: 26.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fi.svg', timezone_name: 'Europe/Helsinki', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 75, name: 'France', iso3: 'FRA', iso2: 'FR', phone_code: '33', currency: 'EUR', currency_symbol: '€', latitude: 46.00000000, longitude: 2.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fr.svg', timezone_name: 'Europe/Paris', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 76, name: 'French Guiana', iso3: 'GUF', iso2: 'GF', phone_code: '594', currency: 'EUR', currency_symbol: '€', latitude: 4.00000000, longitude: -53.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gf.svg', timezone_name: 'America/Cayenne', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 77, name: 'French Polynesia', iso3: 'PYF', iso2: 'PF', phone_code: '689', currency: 'XPF', currency_symbol: 'F', latitude: -15.00000000, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pf.svg', timezone_name: 'Pacific/Gambier', timezone_utc: 'UTC-09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 78, name: 'French Southern Territories', iso3: 'ATF', iso2: 'TF', phone_code: '262', currency: 'EUR', currency_symbol: '€', latitude: -49.25000000, longitude: 69.16700000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tf.svg', timezone_name: 'Indian/Kerguelen', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 79, name: 'Gabon', iso3: 'GAB', iso2: 'GA', phone_code: '241', currency: 'XAF', currency_symbol: 'FCFA', latitude: -1.00000000, longitude: 11.75000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ga.svg', timezone_name: 'Africa/Libreville', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 80, name: 'Gambia The', iso3: 'GMB', iso2: 'GM', phone_code: '220', currency: 'GMD', currency_symbol: 'GMD', latitude: 13.46666666, longitude: -16.56666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gm.svg', timezone_name: 'Africa/Banjul', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 81, name: 'Georgia', iso3: 'GEO', iso2: 'GE', phone_code: '995', currency: 'GEL', currency_symbol: '₾', latitude: 42.00000000, longitude: 43.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ge.svg', timezone_name: 'Asia/Tbilisi', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 82, name: 'Germany', iso3: 'DEU', iso2: 'DE', phone_code: '49', currency: 'EUR', currency_symbol: '€', latitude: 51.00000000, longitude: 9.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/de.svg', timezone_name: 'Europe/Berlin', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 83, name: 'Ghana', iso3: 'GHA', iso2: 'GH', phone_code: '233', currency: 'GHS', currency_symbol: '¢', latitude: 8.00000000, longitude: -2.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gh.svg', timezone_name: 'Africa/Accra', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 84, name: 'Gibraltar', iso3: 'GIB', iso2: 'GI', phone_code: '350', currency: 'GIP', currency_symbol: '£', latitude: 36.13333333, longitude: -5.35000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gi.svg', timezone_name: 'Europe/Gibraltar', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 85, name: 'Greece', iso3: 'GRC', iso2: 'GR', phone_code: '30', currency: 'EUR', currency_symbol: '€', latitude: 39.00000000, longitude: 22.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gr.svg', timezone_name: 'Europe/Athens', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 86, name: 'Greenland', iso3: 'GRL', iso2: 'GL', phone_code: '299', currency: 'DKK', currency_symbol: 'kr', latitude: 72.00000000, longitude: -40.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gl.svg', timezone_name: 'America/Danmarkshavn', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 87, name: 'Grenada', iso3: 'GRD', iso2: 'GD', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 12.11666666, longitude: -61.66666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gd.svg', timezone_name: 'America/Grenada', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 88, name: 'Guadeloupe', iso3: 'GLP', iso2: 'GP', phone_code: '590', currency: 'EUR', currency_symbol: '€', latitude: 16.25000000, longitude: -61.58333300, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gp.svg', timezone_name: 'America/Guadeloupe', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 89, name: 'Guam', iso3: 'GUM', iso2: 'GU', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 13.46666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gu.svg', timezone_name: 'Pacific/Guam', timezone_utc: 'UTC+10:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 90, name: 'Guatemala', iso3: 'GTM', iso2: 'GT', phone_code: '502', currency: 'GTQ', currency_symbol: 'Q', latitude: 15.50000000, longitude: -90.25000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gt.svg', timezone_name: 'America/Guatemala', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 91, name: 'Guernsey and Alderney', iso3: 'GGY', iso2: 'GG', phone_code: '44', currency: 'GBP', currency_symbol: '£', latitude: 49.46666666, longitude: -2.58333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gg.svg', timezone_name: 'Europe/Guernsey', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 92, name: 'Guinea', iso3: 'GIN', iso2: 'GN', phone_code: '224', currency: 'GNF', currency_symbol: 'GFr', latitude: 11.00000000, longitude: -10.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gn.svg', timezone_name: 'Africa/Conakry', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 93, name: 'Guinea-Bissau', iso3: 'GNB', iso2: 'GW', phone_code: '245', currency: 'XOF', currency_symbol: 'CFA', latitude: 12.00000000, longitude: -15.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gw.svg', timezone_name: 'Africa/Bissau', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 94, name: 'Guyana', iso3: 'GUY', iso2: 'GY', phone_code: '592', currency: 'GYD', currency_symbol: '$', latitude: 5.00000000, longitude: -59.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gy.svg', timezone_name: 'America/Guyana', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 95, name: 'Haiti', iso3: 'HTI', iso2: 'HT', phone_code: '509', currency: 'HTG', currency_symbol: 'HTG', latitude: 19.00000000, longitude: -72.41666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ht.svg', timezone_name: 'America/Port-au-Prince', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 96, name: 'Heard Island and McDonald Islands', iso3: 'HMD', iso2: 'HM', phone_code: '672', currency: 'AUD', currency_symbol: 'AU$', latitude: -53.10000000, longitude: 72.51666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/hm.svg', timezone_name: 'Indian/Kerguelen', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 97, name: 'Honduras', iso3: 'HND', iso2: 'HN', phone_code: '504', currency: 'HNL', currency_symbol: 'L', latitude: 15.00000000, longitude: -86.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/hn.svg', timezone_name: 'America/Tegucigalpa', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 98, name: 'Hong Kong S.A.R.', iso3: 'HKG', iso2: 'HK', phone_code: '852', currency: 'HKD', currency_symbol: 'HK$', latitude: 22.25000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/hk.svg', timezone_name: 'Asia/Hong_Kong', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 99, name: 'Hungary', iso3: 'HUN', iso2: 'HU', phone_code: '36', currency: 'HUF', currency_symbol: 'Ft', latitude: 47.00000000, longitude: 20.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/hu.svg', timezone_name: 'Europe/Budapest', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 100, name: 'Iceland', iso3: 'ISL', iso2: 'IS', phone_code: '354', currency: 'ISK', currency_symbol: 'kr', latitude: 65.00000000, longitude: -18.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/is.svg', timezone_name: 'Atlantic/Reykjavik', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 101, name: 'India', iso3: 'IND', iso2: 'IN', phone_code: '91', currency: 'INR', currency_symbol: '₹', latitude: 20.00000000, longitude: 77.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/in.svg', timezone_name: 'Asia/Kolkata', timezone_utc: 'UTC+05:30', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 102, name: 'Indonesia', iso3: 'IDN', iso2: 'ID', phone_code: '62', currency: 'IDR', currency_symbol: 'Rp', latitude: -5.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/id.svg', timezone_name: 'Asia/Jakarta', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 103, name: 'Iran', iso3: 'IRN', iso2: 'IR', phone_code: '98', currency: 'IRR', currency_symbol: '﷼', latitude: 32.00000000, longitude: 53.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ir.svg', timezone_name: 'Asia/Tehran', timezone_utc: 'UTC+03:30', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 104, name: 'Iraq', iso3: 'IRQ', iso2: 'IQ', phone_code: '964', currency: 'IQD', currency_symbol: 'ع.د', latitude: 33.00000000, longitude: 44.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/iq.svg', timezone_name: 'Asia/Baghdad', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 105, name: 'Ireland', iso3: 'IRL', iso2: 'IE', phone_code: '353', currency: 'EUR', currency_symbol: '€', latitude: 53.00000000, longitude: -8.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ie.svg', timezone_name: 'Europe/Dublin', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 106, name: 'Israel', iso3: 'ISR', iso2: 'IL', phone_code: '972', currency: 'ILS', currency_symbol: '₪', latitude: 31.50000000, longitude: 34.75000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/il.svg', timezone_name: 'Asia/Jerusalem', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 107, name: 'Italy', iso3: 'ITA', iso2: 'IT', phone_code: '39', currency: 'EUR', currency_symbol: '€', latitude: 42.83333333, longitude: 12.83333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/it.svg', timezone_name: 'Europe/Rome', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 108, name: 'Jamaica', iso3: 'JAM', iso2: 'JM', phone_code: '1', currency: 'JMD', currency_symbol: 'J$', latitude: 18.25000000, longitude: -77.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/jm.svg', timezone_name: 'America/Jamaica', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 109, name: 'Japan', iso3: 'JPN', iso2: 'JP', phone_code: '81', currency: 'JPY', currency_symbol: '¥', latitude: 36.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/jp.svg', timezone_name: 'Asia/Tokyo', timezone_utc: 'UTC+09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 110, name: 'Jersey', iso3: 'JEY', iso2: 'JE', phone_code: '44', currency: 'GBP', currency_symbol: '£', latitude: 49.25000000, longitude: -2.16666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/je.svg', timezone_name: 'Europe/Jersey', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 111, name: 'Jordan', iso3: 'JOR', iso2: 'JO', phone_code: '962', currency: 'JOD', currency_symbol: 'JOD', latitude: 31.00000000, longitude: 36.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/jo.svg', timezone_name: 'Asia/Amman', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 112, name: 'Kazakhstan', iso3: 'KAZ', iso2: 'KZ', phone_code: '7', currency: 'KZT', currency_symbol: 'лв', latitude: 48.00000000, longitude: 68.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kz.svg', timezone_name: 'Asia/Almaty', timezone_utc: 'UTC+06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 113, name: 'Kenya', iso3: 'KEN', iso2: 'KE', phone_code: '254', currency: 'KES', currency_symbol: 'KES', latitude: 1.00000000, longitude: 38.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ke.svg', timezone_name: 'Africa/Nairobi', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 114, name: 'Kiribati', iso3: 'KIR', iso2: 'KI', phone_code: '686', currency: 'AUD', currency_symbol: 'AU$', latitude: 1.41666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ki.svg', timezone_name: 'Pacific/Enderbury', timezone_utc: 'UTC+13:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 115, name: 'North Korea', iso3: 'PRK', iso2: 'KP', phone_code: '850', currency: 'KPW', currency_symbol: '₩', latitude: 40.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kp.svg', timezone_name: 'Asia/Pyongyang', timezone_utc: 'UTC+09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 116, name: 'South Korea', iso3: 'KOR', iso2: 'KR', phone_code: '82', currency: 'KRW', currency_symbol: '₩', latitude: 37.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kr.svg', timezone_name: 'Asia/Seoul', timezone_utc: 'UTC+09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 117, name: 'Kuwait', iso3: 'KWT', iso2: 'KW', phone_code: '965', currency: 'KWD', currency_symbol: 'د.ك', latitude: 29.50000000, longitude: 45.75000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kw.svg', timezone_name: 'Asia/Kuwait', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 118, name: 'Kyrgyzstan', iso3: 'KGZ', iso2: 'KG', phone_code: '996', currency: 'KGS', currency_symbol: 'лв', latitude: 41.00000000, longitude: 75.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kg.svg', timezone_name: 'Asia/Bishkek', timezone_utc: 'UTC+06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 119, name: 'Laos', iso3: 'LAO', iso2: 'LA', phone_code: '856', currency: 'LAK', currency_symbol: '₭', latitude: 18.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/la.svg', timezone_name: 'Asia/Vientiane', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 120, name: 'Latvia', iso3: 'LVA', iso2: 'LV', phone_code: '371', currency: 'EUR', currency_symbol: 'Ls', latitude: 57.00000000, longitude: 25.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lv.svg', timezone_name: 'Europe/Riga', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 121, name: 'Lebanon', iso3: 'LBN', iso2: 'LB', phone_code: '961', currency: 'LBP', currency_symbol: '£', latitude: 33.83333333, longitude: 35.83333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lb.svg', timezone_name: 'Asia/Beirut', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 122, name: 'Lesotho', iso3: 'LSO', iso2: 'LS', phone_code: '266', currency: 'LSL', currency_symbol: 'LSL', latitude: -29.50000000, longitude: 28.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ls.svg', timezone_name: 'Africa/Maseru', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 123, name: 'Liberia', iso3: 'LBR', iso2: 'LR', phone_code: '231', currency: 'LRD', currency_symbol: '$', latitude: 6.50000000, longitude: -9.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lr.svg', timezone_name: 'Africa/Monrovia', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 124, name: 'Libya', iso3: 'LBY', iso2: 'LY', phone_code: '218', currency: 'LYD', currency_symbol: 'ل.د', latitude: 25.00000000, longitude: 17.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ly.svg', timezone_name: 'Africa/Tripoli', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 125, name: 'Liechtenstein', iso3: 'LIE', iso2: 'LI', phone_code: '423', currency: 'CHF', currency_symbol: 'CHF', latitude: 47.26666666, longitude: 9.53333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/li.svg', timezone_name: 'Europe/Vaduz', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 126, name: 'Lithuania', iso3: 'LTU', iso2: 'LT', phone_code: '370', currency: 'EUR', currency_symbol: 'Lt', latitude: 56.00000000, longitude: 24.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lt.svg', timezone_name: 'Europe/Vilnius', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 127, name: 'Luxembourg', iso3: 'LUX', iso2: 'LU', phone_code: '352', currency: 'EUR', currency_symbol: '€', latitude: 49.75000000, longitude: 6.16666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lu.svg', timezone_name: 'Europe/Luxembourg', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 128, name: 'Macau S.A.R.', iso3: 'MAC', iso2: 'MO', phone_code: '853', currency: 'MOP', currency_symbol: 'MOP$', latitude: 22.16666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mo.svg', timezone_name: 'Asia/Macau', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 129, name: 'Macedonia', iso3: 'MKD', iso2: 'MK', phone_code: '389', currency: 'MKD', currency_symbol: 'ден', latitude: 41.83333333, longitude: 22.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mk.svg', timezone_name: 'Europe/Skopje', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 130, name: 'Madagascar', iso3: 'MDG', iso2: 'MG', phone_code: '261', currency: 'MGA', currency_symbol: 'Ar', latitude: -20.00000000, longitude: 47.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mg.svg', timezone_name: 'Indian/Antananarivo', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 131, name: 'Malawi', iso3: 'MWI', iso2: 'MW', phone_code: '265', currency: 'MWK', currency_symbol: 'MK', latitude: -13.50000000, longitude: 34.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mw.svg', timezone_name: 'Africa/Blantyre', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 132, name: 'Malaysia', iso3: 'MYS', iso2: 'MY', phone_code: '60', currency: 'MYR', currency_symbol: 'RM', latitude: 2.50000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/my.svg', timezone_name: 'Asia/Kuala_Lumpur', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 133, name: 'Maldives', iso3: 'MDV', iso2: 'MV', phone_code: '960', currency: 'MVR', currency_symbol: 'MVR', latitude: 3.25000000, longitude: 73.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mv.svg', timezone_name: 'Indian/Maldives', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 134, name: 'Mali', iso3: 'MLI', iso2: 'ML', phone_code: '223', currency: 'XOF', currency_symbol: 'CFA', latitude: 17.00000000, longitude: -4.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ml.svg', timezone_name: 'Africa/Bamako', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 135, name: 'Malta', iso3: 'MLT', iso2: 'MT', phone_code: '356', currency: 'EUR', currency_symbol: '€', latitude: 35.83333333, longitude: 14.58333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mt.svg', timezone_name: 'Europe/Malta', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 136, name: 'Isle of Man', iso3: 'IMN', iso2: 'IM', phone_code: '44', currency: 'GBP', currency_symbol: '£', latitude: 54.25000000, longitude: -4.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/im.svg', timezone_name: 'Europe/Isle_of_Man', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 137, name: 'Marshall Islands', iso3: 'MHL', iso2: 'MH', phone_code: '692', currency: 'USD', currency_symbol: '$', latitude: 9.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mh.svg', timezone_name: 'Pacific/Kwajalein', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 138, name: 'Martinique', iso3: 'MTQ', iso2: 'MQ', phone_code: '596', currency: 'EUR', currency_symbol: '€', latitude: 14.66666700, longitude: -61.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mq.svg', timezone_name: 'America/Martinique', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 139, name: 'Mauritania', iso3: 'MRT', iso2: 'MR', phone_code: '222', currency: 'MRO', currency_symbol: 'UM', latitude: 20.00000000, longitude: -12.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mr.svg', timezone_name: 'Africa/Nouakchott', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 140, name: 'Mauritius', iso3: 'MUS', iso2: 'MU', phone_code: '230', currency: 'MUR', currency_symbol: '₨', latitude: -20.28333333, longitude: 57.55000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mu.svg', timezone_name: 'Indian/Mauritius', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 141, name: 'Mayotte', iso3: 'MYT', iso2: 'YT', phone_code: '262', currency: 'EUR', currency_symbol: '€', latitude: -12.83333333, longitude: 45.16666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/yt.svg', timezone_name: 'Indian/Mayotte', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 142, name: 'Mexico', iso3: 'MEX', iso2: 'MX', phone_code: '52', currency: 'MXN', currency_symbol: '$', latitude: 23.00000000, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mx.svg', timezone_name: 'America/Bahia_Banderas', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 143, name: 'Micronesia', iso3: 'FSM', iso2: 'FM', phone_code: '691', currency: 'USD', currency_symbol: '$', latitude: 6.91666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/fm.svg', timezone_name: 'Pacific/Chuuk', timezone_utc: 'UTC+10:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 144, name: 'Moldova', iso3: 'MDA', iso2: 'MD', phone_code: '373', currency: 'MDL', currency_symbol: 'MDL', latitude: 47.00000000, longitude: 29.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/md.svg', timezone_name: 'Europe/Chisinau', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 145, name: 'Monaco', iso3: 'MCO', iso2: 'MC', phone_code: '377', currency: 'EUR', currency_symbol: '€', latitude: 43.73333333, longitude: 7.40000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mc.svg', timezone_name: 'Europe/Monaco', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 146, name: 'Mongolia', iso3: 'MNG', iso2: 'MN', phone_code: '976', currency: 'MNT', currency_symbol: '₮', latitude: 46.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mn.svg', timezone_name: 'Asia/Choibalsan', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 147, name: 'Montenegro', iso3: 'MNE', iso2: 'ME', phone_code: '382', currency: 'EUR', currency_symbol: '€', latitude: 42.50000000, longitude: 19.30000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/me.svg', timezone_name: 'Europe/Podgorica', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 148, name: 'Montserrat', iso3: 'MSR', iso2: 'MS', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 16.75000000, longitude: -62.20000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ms.svg', timezone_name: 'America/Montserrat', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 149, name: 'Morocco', iso3: 'MAR', iso2: 'MA', phone_code: '212', currency: 'MAD', currency_symbol: 'د.م.', latitude: 32.00000000, longitude: -5.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ma.svg', timezone_name: 'Africa/Casablanca', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 150, name: 'Mozambique', iso3: 'MOZ', iso2: 'MZ', phone_code: '258', currency: 'MZN', currency_symbol: 'MT', latitude: -18.25000000, longitude: 35.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mz.svg', timezone_name: 'Africa/Maputo', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 151, name: 'Myanmar', iso3: 'MMR', iso2: 'MM', phone_code: '95', currency: 'MMK', currency_symbol: 'K', latitude: 22.00000000, longitude: 98.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mm.svg', timezone_name: 'Asia/Yangon', timezone_utc: 'UTC+06:30', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 152, name: 'Namibia', iso3: 'NAM', iso2: 'NA', phone_code: '264', currency: 'NAD', currency_symbol: '$', latitude: -22.00000000, longitude: 17.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/na.svg', timezone_name: 'Africa/Windhoek', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 153, name: 'Nauru', iso3: 'NRU', iso2: 'NR', phone_code: '674', currency: 'AUD', currency_symbol: 'AU$', latitude: -0.53333333, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nr.svg', timezone_name: 'Pacific/Nauru', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 154, name: 'Nepal', iso3: 'NPL', iso2: 'NP', phone_code: '977', currency: 'NPR', currency_symbol: '₨', latitude: 28.00000000, longitude: 84.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/np.svg', timezone_name: 'Asia/Kathmandu', timezone_utc: 'UTC+05:45', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 155, name: 'Caribbean Netherlands', iso3: 'BES', iso2: 'BQ', phone_code: '599', currency: 'USD', currency_symbol: '$', latitude: 12.15000000, longitude: -68.26666700, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bq.svg', timezone_name: 'America/Anguilla', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 156, name: 'Netherlands', iso3: 'NLD', iso2: 'NL', phone_code: '31', currency: 'EUR', currency_symbol: 'ƒ', latitude: 52.50000000, longitude: 5.75000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nl.svg', timezone_name: 'Europe/Amsterdam', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 157, name: 'New Caledonia', iso3: 'NCL', iso2: 'NC', phone_code: '687', currency: 'XPF', currency_symbol: 'F', latitude: -21.50000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nc.svg', timezone_name: 'Pacific/Noumea', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 158, name: 'New Zealand', iso3: 'NZL', iso2: 'NZ', phone_code: '64', currency: 'NZD', currency_symbol: '$', latitude: -41.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nz.svg', timezone_name: 'Pacific/Auckland', timezone_utc: 'UTC+13:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 159, name: 'Nicaragua', iso3: 'NIC', iso2: 'NI', phone_code: '505', currency: 'NIO', currency_symbol: 'C$', latitude: 13.00000000, longitude: -85.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ni.svg', timezone_name: 'America/Managua', timezone_utc: 'UTC-06:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 160, name: 'Niger', iso3: 'NER', iso2: 'NE', phone_code: '227', currency: 'XOF', currency_symbol: 'CFA', latitude: 16.00000000, longitude: 8.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ne.svg', timezone_name: 'Africa/Niamey', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 161, name: 'Nigeria', iso3: 'NGA', iso2: 'NG', phone_code: '234', currency: 'NGN', currency_symbol: '₦', latitude: 10.00000000, longitude: 8.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ng.svg', timezone_name: 'Africa/Lagos', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 162, name: 'Niue', iso3: 'NIU', iso2: 'NU', phone_code: '683', currency: 'NZD', currency_symbol: 'NZ$', latitude: -19.03333333, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nu.svg', timezone_name: 'Pacific/Niue', timezone_utc: 'UTC-11:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 163, name: 'Norfolk Island', iso3: 'NFK', iso2: 'NF', phone_code: '672', currency: 'AUD', currency_symbol: 'AU$', latitude: -29.03333333, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/nf.svg', timezone_name: 'Pacific/Norfolk', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 164, name: 'Northern Mariana Islands', iso3: 'MNP', iso2: 'MP', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 15.20000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mp.svg', timezone_name: 'Pacific/Saipan', timezone_utc: 'UTC+10:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 165, name: 'Norway', iso3: 'NOR', iso2: 'NO', phone_code: '47', currency: 'NOK', currency_symbol: 'kr', latitude: 62.00000000, longitude: 10.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/no.svg', timezone_name: 'Europe/Oslo', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 166, name: 'Oman', iso3: 'OMN', iso2: 'OM', phone_code: '968', currency: 'OMR', currency_symbol: '﷼', latitude: 21.00000000, longitude: 57.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/om.svg', timezone_name: 'Asia/Muscat', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 167, name: 'Pakistan', iso3: 'PAK', iso2: 'PK', phone_code: '92', currency: 'PKR', currency_symbol: '₨', latitude: 30.00000000, longitude: 70.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pk.svg', timezone_name: 'Asia/Karachi', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 168, name: 'Palau', iso3: 'PLW', iso2: 'PW', phone_code: '680', currency: 'USD', currency_symbol: '$', latitude: 7.50000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pw.svg', timezone_name: 'Pacific/Palau', timezone_utc: 'UTC+09:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 169, name: 'Palestinian Territory Occupied', iso3: 'PSE', iso2: 'PS', phone_code: '970', currency: 'ILS', currency_symbol: '₪', latitude: 31.90000000, longitude: 35.20000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ps.svg', timezone_name: 'Asia/Gaza', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 170, name: 'Panama', iso3: 'PAN', iso2: 'PA', phone_code: '507', currency: 'PAB', currency_symbol: 'B/.', latitude: 9.00000000, longitude: -80.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pa.svg', timezone_name: 'America/Panama', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 171, name: 'Papua new Guinea', iso3: 'PNG', iso2: 'PG', phone_code: '675', currency: 'PGK', currency_symbol: 'PGK', latitude: -6.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pg.svg', timezone_name: 'Pacific/Bougainville', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 172, name: 'Paraguay', iso3: 'PRY', iso2: 'PY', phone_code: '595', currency: 'PYG', currency_symbol: 'Gs', latitude: -23.00000000, longitude: -58.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/py.svg', timezone_name: 'America/Asuncion', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 173, name: 'Peru', iso3: 'PER', iso2: 'PE', phone_code: '51', currency: 'PEN', currency_symbol: 'S/.', latitude: -10.00000000, longitude: -76.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pe.svg', timezone_name: 'America/Lima', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 174, name: 'Philippines', iso3: 'PHL', iso2: 'PH', phone_code: '63', currency: 'PHP', currency_symbol: '₱', latitude: 13.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ph.svg', timezone_name: 'Asia/Manila', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 175, name: 'Pitcairn Island', iso3: 'PCN', iso2: 'PN', phone_code: '870', currency: 'NZD', currency_symbol: 'NZ$', latitude: -25.06666666, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pn.svg', timezone_name: 'Pacific/Pitcairn', timezone_utc: 'UTC-08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 176, name: 'Poland', iso3: 'POL', iso2: 'PL', phone_code: '48', currency: 'PLN', currency_symbol: 'zł', latitude: 52.00000000, longitude: 20.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pl.svg', timezone_name: 'Europe/Warsaw', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 177, name: 'Portugal', iso3: 'PRT', iso2: 'PT', phone_code: '351', currency: 'EUR', currency_symbol: '€', latitude: 39.50000000, longitude: -8.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pt.svg', timezone_name: 'Atlantic/Azores', timezone_utc: 'UTC-01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 178, name: 'Puerto Rico', iso3: 'PRI', iso2: 'PR', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 18.25000000, longitude: -66.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pr.svg', timezone_name: 'America/Puerto_Rico', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 179, name: 'Qatar', iso3: 'QAT', iso2: 'QA', phone_code: '974', currency: 'QAR', currency_symbol: '﷼', latitude: 25.50000000, longitude: 51.25000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/qa.svg', timezone_name: 'Asia/Qatar', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 180, name: 'Reunion', iso3: 'REU', iso2: 'RE', phone_code: '262', currency: 'EUR', currency_symbol: '€', latitude: -21.15000000, longitude: 55.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/re.svg', timezone_name: 'Indian/Reunion', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 181, name: 'Romania', iso3: 'ROU', iso2: 'RO', phone_code: '40', currency: 'RON', currency_symbol: 'lei', latitude: 46.00000000, longitude: 25.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ro.svg', timezone_name: 'Europe/Bucharest', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 182, name: 'Russia', iso3: 'RUS', iso2: 'RU', phone_code: '7', currency: 'RUB', currency_symbol: 'руб', latitude: 60.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ru.svg', timezone_name: 'Asia/Anadyr', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 183, name: 'Rwanda', iso3: 'RWA', iso2: 'RW', phone_code: '250', currency: 'RWF', currency_symbol: 'R₣', latitude: -2.00000000, longitude: 30.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/rw.svg', timezone_name: 'Africa/Kigali', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 184, name: 'Saint Helena', iso3: 'SHN', iso2: 'SH', phone_code: '290', currency: 'SHP', currency_symbol: '£', latitude: -15.95000000, longitude: -5.70000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sh.svg', timezone_name: 'Atlantic/St_Helena', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 185, name: 'Saint Kitts And Nevis', iso3: 'KNA', iso2: 'KN', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 17.33333333, longitude: -62.75000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/kn.svg', timezone_name: 'America/St_Kitts', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 186, name: 'Saint Lucia', iso3: 'LCA', iso2: 'LC', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 13.88333333, longitude: -60.96666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lc.svg', timezone_name: 'America/St_Lucia', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 187, name: 'Saint Pierre and Miquelon', iso3: 'SPM', iso2: 'PM', phone_code: '508', currency: 'EUR', currency_symbol: '€', latitude: 46.83333333, longitude: -56.33333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/pm.svg', timezone_name: 'America/Miquelon', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 188, name: 'Saint Vincent And The Grenadines', iso3: 'VCT', iso2: 'VC', phone_code: '1', currency: 'XCD', currency_symbol: 'EC$', latitude: 13.25000000, longitude: -61.20000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/vc.svg', timezone_name: 'America/St_Vincent', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 189, name: 'Saint-Barthelemy', iso3: 'BLM', iso2: 'BL', phone_code: '590', currency: 'EUR', currency_symbol: '€', latitude: 18.50000000, longitude: -63.41666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/bl.svg', timezone_name: 'America/St_Barthelemy', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 190, name: 'Saint-Martin (French part)', iso3: 'MAF', iso2: 'MF', phone_code: '590', currency: 'EUR', currency_symbol: '€', latitude: 18.08333333, longitude: -63.95000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/mf.svg', timezone_name: 'America/Marigot', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 191, name: 'Samoa', iso3: 'WSM', iso2: 'WS', phone_code: '685', currency: 'WST', currency_symbol: 'WS$', latitude: -13.58333333, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ws.svg', timezone_name: 'Pacific/Apia', timezone_utc: 'UTC+14:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 192, name: 'San Marino', iso3: 'SMR', iso2: 'SM', phone_code: '378', currency: 'EUR', currency_symbol: '€', latitude: 43.76666666, longitude: 12.41666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sm.svg', timezone_name: 'Europe/San_Marino', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 193, name: 'Sao Tome and Principe', iso3: 'STP', iso2: 'ST', phone_code: '239', currency: 'STD', currency_symbol: 'Db', latitude: 1.00000000, longitude: 7.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/st.svg', timezone_name: 'Africa/Sao_Tome', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 194, name: 'Saudi Arabia', iso3: 'SAU', iso2: 'SA', phone_code: '966', currency: 'SAR', currency_symbol: '﷼', latitude: 25.00000000, longitude: 45.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sa.svg', timezone_name: 'Asia/Riyadh', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 195, name: 'Senegal', iso3: 'SEN', iso2: 'SN', phone_code: '221', currency: 'XOF', currency_symbol: 'CFA', latitude: 14.00000000, longitude: -14.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sn.svg', timezone_name: 'Africa/Dakar', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 196, name: 'Serbia', iso3: 'SRB', iso2: 'RS', phone_code: '381', currency: 'RSD', currency_symbol: 'Дин.', latitude: 44.00000000, longitude: 21.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/rs.svg', timezone_name: 'Europe/Belgrade', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 197, name: 'Seychelles', iso3: 'SYC', iso2: 'SC', phone_code: '248', currency: 'SCR', currency_symbol: '₨', latitude: -4.58333333, longitude: 55.66666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sc.svg', timezone_name: 'Indian/Mahe', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 198, name: 'Sierra Leone', iso3: 'SLE', iso2: 'SL', phone_code: '232', currency: 'SLL', currency_symbol: 'Le', latitude: 8.50000000, longitude: -11.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sl.svg', timezone_name: 'Africa/Freetown', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 199, name: 'Singapore', iso3: 'SGP', iso2: 'SG', phone_code: '65', currency: 'SGD', currency_symbol: '$', latitude: 1.36666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sg.svg', timezone_name: 'Asia/Singapore', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 200, name: 'Slovakia', iso3: 'SVK', iso2: 'SK', phone_code: '421', currency: 'EUR', currency_symbol: '€', latitude: 48.66666666, longitude: 19.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sk.svg', timezone_name: 'Europe/Bratislava', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 201, name: 'Slovenia', iso3: 'SVN', iso2: 'SI', phone_code: '386', currency: 'EUR', currency_symbol: '€', latitude: 46.11666666, longitude: 14.81666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/si.svg', timezone_name: 'Europe/Ljubljana', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 202, name: 'Solomon Islands', iso3: 'SLB', iso2: 'SB', phone_code: '677', currency: 'SBD', currency_symbol: '$', latitude: -8.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sb.svg', timezone_name: 'Pacific/Guadalcanal', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 203, name: 'Somalia', iso3: 'SOM', iso2: 'SO', phone_code: '252', currency: 'SOS', currency_symbol: 'S', latitude: 10.00000000, longitude: 49.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/so.svg', timezone_name: 'Africa/Mogadishu', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 204, name: 'South Africa', iso3: 'ZAF', iso2: 'ZA', phone_code: '27', currency: 'ZAR', currency_symbol: 'S', latitude: -29.00000000, longitude: 24.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/za.svg', timezone_name: 'Africa/Johannesburg', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 205, name: 'South Georgia', iso3: 'SGS', iso2: 'GS', phone_code: '500', currency: 'GBP', currency_symbol: '£', latitude: -54.50000000, longitude: -37.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gs.svg', timezone_name: 'Atlantic/South_Georgia', timezone_utc: 'UTC-02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 206, name: 'South Sudan', iso3: 'SSD', iso2: 'SS', phone_code: '211', currency: 'SSP', currency_symbol: 'SSP', latitude: 7.00000000, longitude: 30.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ss.svg', timezone_name: 'Africa/Juba', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 207, name: 'Spain', iso3: 'ESP', iso2: 'ES', phone_code: '34', currency: 'EUR', currency_symbol: '€', latitude: 40.00000000, longitude: -4.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/es.svg', timezone_name: 'Africa/Ceuta', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 208, name: 'Sri Lanka', iso3: 'LKA', iso2: 'LK', phone_code: '94', currency: 'LKR', currency_symbol: '₨', latitude: 7.00000000, longitude: 81.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/lk.svg', timezone_name: 'Asia/Colombo', timezone_utc: 'UTC+05:30', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 209, name: 'Sudan', iso3: 'SDN', iso2: 'SD', phone_code: '249', currency: 'SDG', currency_symbol: 'SDG', latitude: 15.00000000, longitude: 30.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sd.svg', timezone_name: 'Africa/Khartoum', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 210, name: 'Suriname', iso3: 'SUR', iso2: 'SR', phone_code: '597', currency: 'SRD', currency_symbol: '$', latitude: 4.00000000, longitude: -56.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sr.svg', timezone_name: 'America/Paramaribo', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 211, name: 'Svalbard And Jan Mayen Islands', iso3: 'SJM', iso2: 'SJ', phone_code: '47', currency: 'NOK', currency_symbol: 'kr', latitude: 78.00000000, longitude: 20.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sj.svg', timezone_name: 'Arctic/Longyearbyen', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 212, name: 'Swaziland', iso3: 'SWZ', iso2: 'SZ', phone_code: '268', currency: 'SZL', currency_symbol: 'SZL', latitude: -26.50000000, longitude: 31.50000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sz.svg', timezone_name: 'Africa/Mbabane', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 213, name: 'Sweden', iso3: 'SWE', iso2: 'SE', phone_code: '46', currency: 'SEK', currency_symbol: 'kr', latitude: 62.00000000, longitude: 15.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/se.svg', timezone_name: 'Europe/Stockholm', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 214, name: 'Switzerland', iso3: 'CHE', iso2: 'CH', phone_code: '41', currency: 'CHF', currency_symbol: 'CHF', latitude: 47.00000000, longitude: 8.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ch.svg', timezone_name: 'Europe/Zurich', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 215, name: 'Syria', iso3: 'SYR', iso2: 'SY', phone_code: '963', currency: 'SYP', currency_symbol: '£', latitude: 35.00000000, longitude: 38.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sy.svg', timezone_name: 'Asia/Damascus', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 216, name: 'Taiwan', iso3: 'TWN', iso2: 'TW', phone_code: '886', currency: 'TWD', currency_symbol: 'NT$', latitude: 23.50000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tw.svg', timezone_name: 'Asia/Taipei', timezone_utc: 'UTC+08:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 217, name: 'Tajikistan', iso3: 'TJK', iso2: 'TJ', phone_code: '992', currency: 'TJS', currency_symbol: 'TJS', latitude: 39.00000000, longitude: 71.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tj.svg', timezone_name: 'Asia/Dushanbe', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 218, name: 'Tanzania', iso3: 'TZA', iso2: 'TZ', phone_code: '255', currency: 'TZS', currency_symbol: 'TZS', latitude: -6.00000000, longitude: 35.00000000, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tz.svg', timezone_name: 'Africa/Dar_es_Salaam', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 219, name: 'Thailand', iso3: 'THA', iso2: 'TH', phone_code: '66', currency: 'THB', currency_symbol: '฿', latitude: 15.00000000, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/th.svg', timezone_name: 'Asia/Bangkok', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 220, name: 'Togo', iso3: 'TGO', iso2: 'TG', phone_code: '228', currency: 'XOF', currency_symbol: 'CFA', latitude: 8.00000000, longitude: 1.16666666, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tg.svg', timezone_name: 'Africa/Lome', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584') },
  { id: 221, name: 'Tokelau', iso3: 'TKL', iso2: 'TK', phone_code: '690', currency: 'NZD', currency_symbol: 'NZ$', latitude: -9, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tk.svg', timezone_name: 'Pacific/Fakaofo', timezone_utc: 'UTC+13:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 222, name: 'Tonga', iso3: 'TON', iso2: 'TO', phone_code: '676', currency: 'TOP', currency_symbol: 'T$', latitude: -20, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/to.svg', timezone_name: 'Pacific/Tongatapu', timezone_utc: 'UTC+13:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 223, name: 'Trinidad And Tobago', iso3: 'TTO', iso2: 'TT', phone_code: '1', currency: 'TTD', currency_symbol: 'TT$', latitude: 11, longitude: -61, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tt.svg', timezone_name: 'America/Port_of_Spain', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 224, name: 'Tunisia', iso3: 'TUN', iso2: 'TN', phone_code: '216', currency: 'TND', currency_symbol: 'د.ت', latitude: 34, longitude: 9, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tn.svg', timezone_name: 'Africa/Tunis', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 225, name: 'Turkey', iso3: 'TUR', iso2: 'TR', phone_code: '90', currency: 'TRY', currency_symbol: '₤', latitude: 39, longitude: 35, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tr.svg', timezone_name: 'Europe/Istanbul', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 226, name: 'Turkmenistan', iso3: 'TKM', iso2: 'TM', phone_code: '993', currency: 'TMT', currency_symbol: 'm', latitude: 40, longitude: 60, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tm.svg', timezone_name: 'Asia/Ashgabat', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 227, name: 'Turks And Caicos Islands', iso3: 'TCA', iso2: 'TC', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 21.75, longitude: -71.58333333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tc.svg', timezone_name: 'America/Grand_Turk', timezone_utc: 'UTC-05:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 228, name: 'Tuvalu', iso3: 'TUV', iso2: 'TV', phone_code: '688', currency: 'AUD', currency_symbol: '$', latitude: -8, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/tv.svg', timezone_name: 'Pacific/Funafuti', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 229, name: 'Uganda', iso3: 'UGA', iso2: 'UG', phone_code: '256', currency: 'UGX', currency_symbol: 'USh', latitude: 1, longitude: 32, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ug.svg', timezone_name: 'Africa/Kampala', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 230, name: 'Ukraine', iso3: 'UKR', iso2: 'UA', phone_code: '380', currency: 'UAH', currency_symbol: '₴', latitude: 49, longitude: 32, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ua.svg', timezone_name: 'Europe/Kiev', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 231, name: 'United Arab Emirates', iso3: 'ARE', iso2: 'AE', phone_code: '971', currency: 'AED', currency_symbol: 'د.إ', latitude: 24, longitude: 54, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ae.svg', timezone_name: 'Asia/Dubai', timezone_utc: 'UTC+04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 232, name: 'United Kingdom', iso3: 'GBR', iso2: 'GB', phone_code: '44', currency: 'GBP', currency_symbol: '£', latitude: 54, longitude: -2, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/gb.svg', timezone_name: 'Europe/London', timezone_utc: 'UTC±00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 233, name: 'United States', iso3: 'USA', iso2: 'US', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 38, longitude: -97, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/us.svg', timezone_name: 'America/Adak', timezone_utc: 'UTC-10:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 234, name: 'United States Minor Outlying Islands', iso3: 'UMI', iso2: 'UM', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 0, longitude: 0, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/um.svg', timezone_name: 'Pacific/Midway', timezone_utc: 'UTC-11:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 235, name: 'Uruguay', iso3: 'URY', iso2: 'UY', phone_code: '598', currency: 'UYU', currency_symbol: '$U', latitude: -33, longitude: -56, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/uy.svg', timezone_name: 'America/Montevideo', timezone_utc: 'UTC-03:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 236, name: 'Uzbekistan', iso3: 'UZB', iso2: 'UZ', phone_code: '998', currency: 'UZS', currency_symbol: 'лв', latitude: 41, longitude: 64, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/uz.svg', timezone_name: 'Asia/Samarkand', timezone_utc: 'UTC+05:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 237, name: 'Vanuatu', iso3: 'VUT', iso2: 'VU', phone_code: '678', currency: 'VUV', currency_symbol: 'VT‎', latitude: -16, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/vu.svg', timezone_name: 'Pacific/Efate', timezone_utc: 'UTC+11:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 238, name: 'Vatican City State (Holy See)', iso3: 'VAT', iso2: 'VA', phone_code: '379', currency: 'EUR', currency_symbol: '€', latitude: 41.9, longitude: 12.45, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/va.svg', timezone_name: 'Europe/Vatican', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 239, name: 'Venezuela', iso3: 'VEN', iso2: 'VE', phone_code: '58', currency: 'VEF', currency_symbol: 'Bs', latitude: 8, longitude: -66, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ve.svg', timezone_name: 'America/Caracas', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 240, name: 'Vietnam', iso3: 'VNM', iso2: 'VN', phone_code: '84', currency: 'VND', currency_symbol: '₫', latitude: 16.16666666, longitude: 99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/vn.svg', timezone_name: 'Asia/Ho_Chi_Minh', timezone_utc: 'UTC+07:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 241, name: 'Virgin Islands (British)', iso3: 'VGB', iso2: 'VG', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 18.431383, longitude: -64.62305, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/vg.svg', timezone_name: 'America/Tortola', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 242, name: 'Virgin Islands (US)', iso3: 'VIR', iso2: 'VI', phone_code: '1', currency: 'USD', currency_symbol: '$', latitude: 18.34, longitude: -64.93, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/vi.svg', timezone_name: 'America/St_Thomas', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 243, name: 'Wallis And Futuna Islands', iso3: 'WLF', iso2: 'WF', phone_code: '681', currency: 'XPF', currency_symbol: 'F', latitude: -13.3, longitude: -99.99999999, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/wf.svg', timezone_name: 'Pacific/Wallis', timezone_utc: 'UTC+12:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 244, name: 'Western Sahara', iso3: 'ESH', iso2: 'EH', phone_code: '212', currency: 'MAD', currency_symbol: '.د.م', latitude: 24.5, longitude: -13, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/eh.svg', timezone_name: 'Africa/El_Aaiun', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 245, name: 'Yemen', iso3: 'YEM', iso2: 'YE', phone_code: '967', currency: 'YER', currency_symbol: '﷼', latitude: 15, longitude: 48, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/ye.svg', timezone_name: 'Asia/Aden', timezone_utc: 'UTC+03:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 246, name: 'Zambia', iso3: 'ZMB', iso2: 'ZM', phone_code: '260', currency: 'ZMW', currency_symbol: 'ZK', latitude: -15, longitude: 30, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/zm.svg', timezone_name: 'Africa/Lusaka', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 247, name: 'Zimbabwe', iso3: 'ZWE', iso2: 'ZW', phone_code: '263', currency: 'ZWL', currency_symbol: 'Z$', latitude: -20, longitude: 30, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/zw.svg', timezone_name: 'Africa/Harare', timezone_utc: 'UTC+02:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 248, name: 'Kosovo', iso3: 'XKX', iso2: 'XK', phone_code: '383', currency: 'EUR', currency_symbol: '€', latitude: 42.5612909, longitude: 20.3403035, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/xk.svg', timezone_name: 'Europe/Belgrade', timezone_utc: 'UTC+01:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 249, name: 'Curaçao', iso3: 'CUW', iso2: 'CW', phone_code: '599', currency: 'ANG', currency_symbol: 'ƒ', latitude: 12.116667, longitude: -68.933333, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/cw.svg', timezone_name: 'America/Curacao', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null },
  { id: 250, name: 'Sint Maarten (Dutch part)', iso3: 'SXM', iso2: 'SX', phone_code: '1721', currency: 'ANG', currency_symbol: 'ƒ', latitude: 18.033333, longitude: -63.05, flag: 'https://cdn.jsdelivr.net/gh/hampusborgos/country-flags@main/svg/sx.svg', timezone_name: 'America/Anguilla', timezone_utc: 'UTC-04:00', created_at: new Date('2025-07-15 10:31:20.584'), updated_at: null }
];

(async () => {
  try {
    const db = await open({
      filename: getPersistentDbPath(),
      driver: sqlite3.Database
    });

    console.log("🔄 Starting data insertion...");

    // Clear existing data first
    await db.exec("DELETE FROM countries");
    console.log("🗑️  Cleared existing data");

    // Begin transaction
    await db.exec("BEGIN TRANSACTION");

    // Prepare the insert statement
    const stmt = await db.prepare(`
      INSERT OR REPLACE INTO countries (
        id, name, iso3, iso2, phone_code, currency, currency_symbol,
        latitude, longitude, flag, timezone_name, timezone_utc, created_at, updated_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    // Insert each country
    for (const country of countries) {
      // Format datetime as ISO string that Prisma can read
      const createdAt = country.created_at.toISOString();

      await stmt.run(
        country.id,
        country.name,
        country.iso3,
        country.iso2,
        country.phone_code,
        country.currency,
        country.currency_symbol,
        // Convert numbers to strings for Decimal fields in SQLite
        country.latitude.toString(),
        country.longitude.toString(),
        country.flag,
        country.timezone_name,
        country.timezone_utc,
        createdAt,
        null // updated_at
      );
    }

    await stmt.finalize();
    await db.exec("COMMIT");

    console.log(`✅ Successfully inserted ${countries.length} countries`);

    // Verify the data
    const count = await db.get("SELECT COUNT(*) as count FROM countries");
    console.log(`📊 Total records in database: ${count.count}`);

    // Show sample data
    const sample = await db.get("SELECT * FROM countries WHERE id = 1");
    console.log("📝 Sample record:", sample);

    await db.close();
  } catch (error) {
    console.error("❌ Error inserting data:", error);
    process.exit(1);
  }
})();

// ======================================================================================

// STATES INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO states (
    id, name, status, country_id, iso2
  ) VALUES
(1, 'Delhi', 'active', 101, null),
(2, 'Maharastra', 'active', 101, null),
(3, 'West Bengal', 'active', 101, null),
(4, 'Telangana', 'active', 101, null),
(5, 'TamilNadu', 'active', 101, null),
(6, 'Gujarat', 'active', 101, null),
(7, 'Rajasthan', 'active', 101, null),
(8, 'UttarPradesh', 'active', 101, null),
(9, 'Bihar', 'active', 101, null),
(10, 'Madhyapradesh', 'active', 101, null),
(11, 'Kerala', 'active', 101, null),
(12, 'Punjab', 'active', 101, null),
(13, 'Andhra Pradesh', 'active', 101, null),
(14, 'Chhatissgarh', 'active', 101, null),
(15, 'Haryana', 'active', 101, null),
(16, 'Jharkhand', 'active', 101, null),
(17, 'Assam', 'active', 101, null),
(18, 'Karnataka', 'active', 101, null),
(19, 'Odisha', 'active', 101, null),
(20, 'Uttarakhand', 'active', 101, null),
(21, 'uttarapradesh', 'active', 101, null),
(22, 'Himachal Pradesh', 'active', 101, null),
(23, 'Puducherry', 'active', 101, null)
`);

  console.log("✅ Data inserted successfully");
})();

// ====================================================================================

// CITIES INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO cities (
    id, state_id, name, latitude, longitude, mobile, status, city_meta_tags, order_no
  ) VALUES
(1, 1, 'Delhi', '', '', '', 'active', '', 1),
(2, 2, 'Mumbai', '', '', '', 'active', '', 2),
(3, 3, 'Kolkata', '', '', '', 'active', '', 3),
(4, 4, 'Hyderabad', '', '', '', 'active', '', 4),
(5, 5, 'Chennai', '', '', '', 'active', '', 5),
(6, 2, 'Pune', '', '', '', 'active', '', 6),
(7, 6, 'Surat', '', '', '', 'active', '', 7),
(8, 6, 'Ahmedabad', '', '', '', 'active', '', 8),
(9, 7, 'Jaipur', '', '', '', 'active', '', 9),
(10, 8, 'Noida', '', '', '', 'active', '', 10),
(11, 8, 'Lucknow', '', '', '', 'active', '', 11),
(12, 8, 'Kanpur', '', '', '', 'active', '', 12),
(13, 9, 'Patna', '', '', '', 'active', '', 13),
(14, 10, 'Bhopal', '', '', '', 'active', '', 14),
(15, 10, 'Indore', '', '', '', 'active', '', 15),
(16, 11, 'Kochi', '', '', '', 'active', '', 16),
(17, 12, 'Amritsar', '', '', '', 'active', '', 17),
(18, 13, 'Visakhapatnam', '', '', '', 'active', '', 18),
(19, 13, 'Vijayawada', '', '', '', 'active', '', 19),
(20, 14, 'Raipur', '', '', '', 'active', '', 20),
(21, 15, 'Gurugram', '', '', '', 'active', '', 21),
(22, 2, 'Nagpur', '', '', '', 'active', '', 22),
(23, 6, 'Rajkot', '', '', '', 'active', '', 23),
(24, 7, 'Jodhpur', '', '', '', 'active', '', 24),
(25, 8, 'Agra', '', '', '', 'active', '', 25),
(26, 15, 'Chandigargh', '', '', '', 'active', '', 26),
(27, 2, 'Nashik', '', '', '', 'active', '', 27),
(28, 16, 'Jamshedpur', '', '', '', 'active', '', 28),
(29, 2, 'Aurangabad', '', '', '', 'active', '', 29),
(30, 2, 'Thane', '', '', '', 'active', '', 30),
(31, 17, 'Guwahati', '', '', '', 'active', '', 31),
(32, 15, 'Faridabad', '', '', '', 'active', '', 32),
(33, 10, 'Gwalior', '', '', '', 'active', '', 33),
(34, 5, 'Coimbatore', '', '', '', 'active', '', 34),
(35, 18, 'Mangaluru', '', '', '', 'active', '', 35),
(36, 8, 'Varanasi', '', '', '', 'active', '', 36),
(37, 8, 'Prayagraj', '', '', '', 'active', '', 37),
(38, 14, 'Ranchi', '', '', '', 'active', '', 38),
(39, 8, 'Ghaziabad', '', '', '', 'active', '', 39),
(40, 7, 'Kota', '', '', '', 'active', '', 40),
(41, 11, 'Thiruvanthapuram', '', '', '', 'active', '', 41),
(42, 6, 'Vadodara', '', '', '', 'active', '', 42),
(43, 12, 'Ludhiana', '', '', '', 'active', '', 43),
(44, 5, 'Madhurai', '', '', '', 'active', '', 44),
(45, 19, 'Bhubaneswar', '', '', '', 'active', '', 45),
(46, 20, 'Dehradun', '', '', '', 'active', '', 46),
(47, 21, 'Meerut', '', '', '', 'active', '', 47),
(48, 22, 'Shimla', '', '', '', 'active', '', 48),
(49, 10, 'Jabalpur', '', '', '', 'active', '', 49),
(50, 18, 'Mysore', '', '', '', 'active', '', 50),
(51, 23, 'Puducherry', '', '', '', 'active', '', 51),
(52, 13, 'Addanki', '', '', '', 'active', '', 101),
(53, 13, 'Adoni', '', '', '', 'active', '', 102),
(54, 13, 'Akividu', '', '', '', 'active', '', 103),
(55, 13, 'Allagadda', '', '', '', 'active', '', 104),
(56, 13, 'Allur', '', '', '', 'active', '', 105),
(57, 13, 'Amadalavalasa', '', '', '', 'active', '', 106),
(58, 13, 'Amalapuram', '', '', '', 'active', '', 107),
(59, 13, 'Amudalavalasa', '', '', '', 'active', '', 108),
(60, 13, 'Anakapali', '', '', '', 'active', '', 109),
(61, 13, 'Anantapur', '', '', '', 'active', '', 110),
(62, 13, 'Arempudi', '', '', '', 'active', '', 111),
(63, 13, 'Atmakur', '', '', '', 'active', '', 112),
(64, 13, 'Atmakur(Nellore)', '', '', '', 'active', '', 113),
(65, 13, 'Avanigadda', '', '', '', 'active', '', 114),
(66, 13, 'Avilala', '', '', '', 'active', '', 115),
(67, 13, 'Badvel', '', '', '', 'active', '', 116),
(68, 13, 'Balaga', '', '', '', 'active', '', 117),
(69, 13, 'Banaganapalle', '', '', '', 'active', '', 118),
(70, 13, 'Bandarulanka', '', '', '', 'active', '', 119),
(71, 18, 'Bangalore', '', '', '', 'active', '', 120),
(72, 13, 'Banumukkala', '', '', '', 'active', '', 121),
(73, 13, 'Bapatla', '', '', '', 'active', '', 122),
(74, 13, 'Bethamcherla', '', '', '', 'active', '', 123),
(75, 13, 'Bethamcherla', '', '', '', 'active', '', 124),
(76, 13, 'Bheemunipatnam', '', '', '', 'active', '', 125),
(77, 13, 'Bhimavaram', '', '', '', 'active', '', 126),
(78, 13, 'Bobbili', '', '', '', 'active', '', 127),
(79, 13, 'Bobbili', '', '', '', 'active', '', 128),
(80, 13, 'Bowluwada', '', '', '', 'active', '', 129),
(81, 13, 'Buchireddypalem', '', '', '', 'active', '', 130),
(82, 13, 'Buja Buja Nellore', '', '', '', 'active', '', 131),
(83, 13, 'Chebrolu', '', '', '', 'active', '', 132),
(84, 13, 'Cheepurupalle', '', '', '', 'active', '', 133),
(85, 13, 'Chennamukkapalle', '', '', '', 'active', '', 134),
(86, 13, 'Cherlopalle', '', '', '', 'active', '', 135),
(87, 13, 'Chidiga', '', '', '', 'active', '', 136),
(88, 13, 'Chilkaluripet', '', '', '', 'active', '', 137),
(89, 13, 'Chimakurthy', '', '', '', 'active', '', 138),
(90, 13, 'Chintalapudi', '', '', '', 'active', '', 139),
(91, 13, 'Chintalavalasa', '', '', '', 'active', '', 140),
(92, 13, 'Chirala', '', '', '', 'active', '', 141),
(93, 13, 'Chittoor', '', '', '', 'active', '', 142),
(94, 13, 'Chodavaram', '', '', '', 'active', '', 143),
(95, 13, 'Dachepalle', '', '', '', 'active', '', 144),
(96, 13, 'Darsi', '', '', '', 'active', '', 145),
(97, 13, 'Dharmavaram', '', '', '', 'active', '', 146),
(98, 13, 'Dhone', '', '', '', 'active', '', 147),
(99, 13, 'Dommara Nandyal', '', '', '', 'active', '', 148),
(100, 13, 'Dowleswaram', '', '', '', 'active', '', 149),
(101, 13, 'Dwarakatirumala', '', '', '', 'active', '', 150),
(102, 13, 'Eluru', '', '', '', 'active', '', 151),
(103, 13, 'Gadwal', '', '', '', 'active', '', 152),
(104, 13, 'Gajapathinagaram', '', '', '', 'active', '', 153),
(105, 13, 'Gannavaram', '', '', '', 'active', '', 154),
(106, 13, 'Gavaravaram', '', '', '', 'active', '', 155),
(107, 13, 'Giddaluru', '', '', '', 'active', '', 156),
(108, 13, 'Gollaprolu', '', '', '', 'active', '', 157),
(109, 13, 'Gopavaram', '', '', '', 'active', '', 158),
(110, 13, 'Gudivada', '', '', '', 'active', '', 159),
(111, 13, 'Gudur', '', '', '', 'active', '', 160),
(112, 13, 'Guduru', '', '', '', 'active', '', 161),
(113, 13, 'Guntakal', '', '', '', 'active', '', 162),
(114, 13, 'Guntupalle', '', '', '', 'active', '', 163),
(115, 13, 'Guntur', '', '', '', 'active', '', 164),
(116, 13, 'Gurzala', '', '', '', 'active', '', 165),
(117, 13, 'HanumanJunction', '', '', '', 'active', '', 166),
(118, 13, 'Hindupur', '', '', '', 'active', '', 167),
(119, 13, 'Hiramandalam', '', '', '', 'active', '', 168),
(121, 13, 'Ibrahimpatanam', '', '', '', 'active', '', 170),
(122, 13, 'Ichhapuram', '', '', '', 'active', '', 171),
(123, 13, 'Jaggaiahpet', '', '', '', 'active', '', 172),
(124, 13, 'Jammalamadugu', '', '', '', 'active', '', 173),
(125, 13, 'Jangamaheswarapuram', '', '', '', 'active', '', 174),
(126, 13, 'Jangaon', '', '', '', 'active', '', 175),
(127, 13, 'Jangareddygudem', '', '', '', 'active', '', 176),
(128, 13, 'Jarjapupeta', '', '', '', 'active', '', 177),
(129, 13, 'Jharasuguda', '', '', '', 'active', '', 178),
(130, 13, 'Kadapa', '', '', '', 'active', '', 179),
(131, 13, 'Kadiri', '', '', '', 'active', '', 180),
(132, 13, 'Kaikaluru', '', '', '', 'active', '', 181),
(133, 13, 'Kakinada', '', '', '', 'active', '', 182),
(134, 13, 'Kakkalapalle', '', '', '', 'active', '', 183),
(135, 13, 'Kalayandurgam', '', '', '', 'active', '', 184),
(136, 13, 'Kamalapuram', '', '', '', 'active', '', 185),
(137, 13, 'Kamavarapukota', '', '', '', 'active', '', 186),
(138, 13, 'Kambham', '', '', '', 'active', '', 187),
(139, 13, 'Kanapaka', '', '', '', 'active', '', 188),
(140, 13, 'Kandukur', '', '', '', 'active', '', 189),
(141, 13, 'Kanigiri', '', '', '', 'active', '', 190),
(142, 13, 'Kankipadu', '', '', '', 'active', '', 191),
(143, 13, 'Kantabumsuguda', '', '', '', 'active', '', 192),
(144, 4, 'Karimnagar', '', '', '', 'active', '', 193),
(145, 13, 'Kasibugga', '', '', '', 'active', '', 194),
(146, 13, 'Katheru', '', '', '', 'active', '', 195),
(147, 13, 'Kavali', '', '', '', 'active', '', 196),
(148, 13, 'Kaviti', '', '', '', 'active', '', 197),
(149, 13, 'Kondapalli', '', '', '', 'active', '', 198),
(150, 13, 'Kothavalasa', '', '', '', 'active', '', 199),
(151, 13, 'Kovvur', '', '', '', 'active', '', 200),
(152, 13, 'Kuppam', '', '', '', 'active', '', 201),
(153, 13, 'Kurnool', '', '', '', 'active', '', 202),
(154, 13, 'L.A Sagaram', '', '', '', 'active', '', 203),
(155, 13, 'Lakshmipuram', '', '', '', 'active', '', 204),
(156, 13, 'Macherla', '', '', '', 'active', '', 205),
(157, 13, 'Machilipatnam', '', '', '', 'active', '', 206),
(158, 13, 'Madakasira', '', '', '', 'active', '', 207),
(159, 13, 'Madanapalle', '', '', '', 'active', '', 208),
(160, 13, 'Mahabubnagar', '', '', '', 'active', '', 209),
(161, 13, 'Malicherla', '', '', '', 'active', '', 210),
(162, 13, 'Mamidalapadu', '', '', '', 'active', '', 211),
(163, 13, 'Mancherla', '', '', '', 'active', '', 212),
(164, 13, 'Mandapeta', '', '', '', 'active', '', 213),
(165, 13, 'Mangalagiri', '', '', '', 'active', '', 214),
(166, 13, 'Mangalam', '', '', '', 'active', '', 215),
(167, 13, 'Mangampeta', '', '', '', 'active', '', 216),
(168, 13, 'Mangamsamudram', '', '', '', 'active', '', 217),
(169, 13, 'Marakapuram', '', '', '', 'active', '', 218),
(170, 13, 'Modameedipalli', '', '', '', 'active', '', 219),
(171, 13, 'Moragudi', '', '', '', 'active', '', 220),
(172, 13, 'Muddanur', '', '', '', 'active', '', 221),
(173, 13, 'Mummidivaram', '', '', '', 'active', '', 222),
(174, 13, 'Mydukur', '', '', '', 'active', '', 223),
(175, 13, 'Nagari', '', '', '', 'active', '', 224),
(176, 13, 'Naidupeta', '', '', '', 'active', '', 225),
(177, 4, 'Nalgonda', '', '', '', 'active', '', 226),
(178, 13, 'Nandigama', '', '', '', 'active', '', 227),
(179, 13, 'Nandikotkur', '', '', '', 'active', '', 228),
(180, 13, 'Nandyal', '', '', '', 'active', '', 229),
(181, 13, 'Narasannapeta', '', '', '', 'active', '', 230),
(182, 13, 'Narasapuram', '', '', '', 'active', '', 231),
(183, 13, 'Narasipatnam', '', '', '', 'active', '', 232),
(184, 13, 'Narsaraopet', '', '', '', 'active', '', 233),
(185, 13, 'Nellimarla', '', '', '', 'active', '', 234),
(186, 13, 'Nellore', '', '', '', 'active', '', 235),
(187, 13, 'Nidadavolu', '', '', '', 'active', '', 236),
(188, 13, 'Nizamabad', '', '', '', 'active', '', 237),
(189, 13, 'Nuzvid', '', '', '', 'active', '', 238),
(190, 13, 'Palakollu', '', '', '', 'active', '', 239),
(191, 13, 'Palakonda', '', '', '', 'active', '', 240),
(192, 13, 'Palamaner', '', '', '', 'active', '', 241),
(193, 13, 'Palasa', '', '', '', 'active', '', 242),
(194, 13, 'Pamidi', '', '', '', 'active', '', 243),
(195, 13, 'Parvathipuram', '', '', '', 'active', '', 244),
(196, 13, 'Payakaraopeta', '', '', '', 'active', '', 245),
(197, 13, 'Pedana', '', '', '', 'active', '', 246),
(198, 13, 'Peddapuram', '', '', '', 'active', '', 247),
(199, 13, 'Penukonda', '', '', '', 'active', '', 248),
(200, 13, 'Piduguralla', '', '', '', 'active', '', 249),
(201, 13, 'Pileru', '', '', '', 'active', '', 250),
(202, 13, 'Pithapuram', '', '', '', 'active', '', 251),
(203, 13, 'Podili', '', '', '', 'active', '', 252),
(204, 13, 'Ponnur', '', '', '', 'active', '', 253),
(205, 13, 'Proddatur', '', '', '', 'active', '', 254),
(206, 13, 'Pulivendula', '', '', '', 'active', '', 255),
(207, 13, 'Punganur', '', '', '', 'active', '', 256),
(208, 13, 'Puttaparthi', '', '', '', 'active', '', 257),
(209, 13, 'Putur', '', '', '', 'active', '', 258),
(210, 13, 'Rajahmundry', '', '', '', 'active', '', 259),
(211, 13, 'Rajam', '', '', '', 'active', '', 260),
(212, 13, 'Rajampeta', '', '', '', 'active', '', 261),
(213, 13, 'Ramachandrapuram', '', '', '', 'active', '', 262),
(214, 4, 'Ramagundam', '', '', '', 'active', '', 263),
(215, 13, 'Raparla', '', '', '', 'active', '', 264),
(216, 13, 'Rayachoti', '', '', '', 'active', '', 265),
(217, 13, 'Rayadurgam', '', '', '', 'active', '', 266),
(218, 13, 'Repalle', '', '', '', 'active', '', 267),
(219, 13, 'Salur', '', '', '', 'active', '', 268),
(220, 13, 'Samalkot', '', '', '', 'active', '', 269),
(221, 13, 'Samarlakota', '', '', '', 'active', '', 270),
(222, 13, 'Sattenapalle', '', '', '', 'active', '', 271),
(223, 13, 'Srikakulam', '', '', '', 'active', '', 272),
(224, 13, 'Srikalahasthi', '', '', '', 'active', '', 273),
(225, 13, 'Sullurpeta', '', '', '', 'active', '', 274),
(226, 13, 'Tadepalle', '', '', '', 'active', '', 275),
(227, 13, 'Tadepalligudem', '', '', '', 'active', '', 276),
(228, 13, 'Tadigadapa', '', '', '', 'active', '', 277),
(229, 13, 'Tadipatri', '', '', '', 'active', '', 278),
(230, 13, 'Tanuku', '', '', '', 'active', '', 279),
(231, 13, 'Tanuku Rural', '', '', '', 'active', '', 280),
(232, 13, 'Tenali', '', '', '', 'active', '', 281),
(233, 13, 'Tenali', '', '', '', 'active', '', 282),
(234, 13, 'Tirupati', '', '', '', 'active', '', 283),
(235, 13, 'Tiruvuru', '', '', '', 'active', '', 284),
(236, 13, 'Tuni', '', '', '', 'active', '', 285),
(237, 13, 'Venkatagiri', '', '', '', 'active', '', 286),
(238, 13, 'Vijayawada', '', '', '', 'active', '', 287),
(239, 13, 'Vinukonda', '', '', '', 'active', '', 288),
(241, 13, 'Vizianagaram', '', '', '', 'active', '', 290),
(242, 13, 'Vuyyur', '', '', '', 'active', '', 291),
(243, 4, 'Warangal', '', '', '', 'active', '', 292),
(244, 13, 'Yelamanchili', '', '', '', 'active', '', 293),
(245, 13, 'Yeleswaram', '', '', '', 'active', '', 294),
(246, 13, 'Yemmiganur', '', '', '', 'active', '', 295),
(247, 13, 'Yerraguntla', '', '', '', 'active', '', 296)
`);

  console.log("✅ Data inserted successfully");
})();

// ======================================================================================

// BLOCK INSERT CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO blocks (
    uuid, block_name, project_id
) VALUES
('ABODE12431', 'Block 1', 1),
('ABODE12432', 'Block 2', 1),
('ABODE12433', 'Block 3', 1),
('ABODE12435', 'Block 4', 1),
('ABODE12436', 'Block 5', 1),
('ABODE12437', 'Block 6', 1),
('ABODE12438', 'Block 7', 1),
('ABODE12439', 'Block 8', 1),
('ABODE12440', 'Block 9', 1),
('ABODE12441', 'Block 10', 1)
`);

  console.log("✅ Block Data inserted successfully");
})();

// ================================================================================================

// LEAD STAGE CODE

(async () => {
  const db = await open({
    filename: getPersistentDbPath(),
    driver: sqlite3.Database
  });

  await db.exec(`
  INSERT OR REPLACE INTO lead_stages (
    name, "order"
  ) VALUES
('New Lead', 1),
('Contacted', 2),
('Engaged', 3),
('Site Visit Scheduled', 4)
`);

  console.log("✅ Lead stages data inserted successfully");
})();

// =======================================================================================

// DELETE CODE

// (async () => {
//   const db = await open({
//     filename: "./prisma/database.sqlite",
//     driver: sqlite3.Database,
//   });

//   await db.exec(`
//         DELETE FROM blocks
//         `);

//   console.log("✅ Data deleted successfully");
// })();
