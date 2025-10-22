const path = require('path');

/**
 * Get the persistent uploads directory path
 * Uses global.persistentUploadsDir if available, otherwise falls back to local uploads
 */
function getPersistentUploadsDir() {
    return global.persistentUploadsDir || path.join(__dirname, "..", "uploads");
}

/**
 * Get the uploads directory for a specific entity (customer, flat, lead, etc.)
 */
function getEntityUploadsDir(entityType, entityUuid) {
    return path.join(getPersistentUploadsDir(), entityType, entityUuid);
}

/**
 * Get the file manager directory for a specific entity
 */
function getEntityFileManagerDir(entityType, entityUuid) {
    return path.join(getEntityUploadsDir(entityType, entityUuid), "filemanager");
}

module.exports = {
    getPersistentUploadsDir,
    getEntityUploadsDir,
    getEntityFileManagerDir
};