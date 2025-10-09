module.exports = {
    // ===============================
    // 🔧 Basic Settings
    // ===============================

    // Port dan host (biar bisa jalan di Render & lokal)
    uiPort: process.env.PORT || 1880,
    uiHost: "0.0.0.0",

    // Nama file flow utama
    flowFile: "flows.json",

    // ===============================
    // 🔒 Login Admin (optional)
    // ===============================
    // Username: master
    // Password: admin123
    adminAuth: {
        type: "credentials",
        users: [{
            username: "master",
            password: "$2b$08$PZ.VkK1ZP8FJX0vJZ1N1xu8F7sBfHjP7IafmV0AcWYkYEx8QawA1K",
            permissions: "*"
        }]
    },

    // ===============================
    // 💾 File Storage & Credentials
    // ===============================
    credentialSecret: process.env.CREDENTIAL_SECRET || "supersecretkey",

    // ===============================
    // 🧠 Editor Theme (optional)
    // ===============================
    editorTheme: {
        projects: {
            enabled: false
        }
    },

    // ===============================
    // ⚙️ Logging
    // ===============================
    logging: {
        console: {
            level: "info",
            metrics: false,
            audit: false
        }
    }
};
