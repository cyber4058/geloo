// ==============================
// 🚀 CONFIGURASI PREMIUM BIO BOT
// ==============================

module.exports = {
    // ==============================
    // 🔐 TELEGRAM BOT CONFIGURATION
    // ==============================
    
    telegramBotToken: process.env.TELEGRAM_BOT_TOKEN || '7784518469:AAFZ8Hjt3k1TP1VFusyxB4cY3cAsM0BWbsY',
    
    // ID Owner bot (Dapatkan dari @userinfobot di Telegram)
    ownerId: process.env.OWNER_ID || '5493099783',
    
    // Nama session untuk WhatsApp
    sessionName: process.env.SESSION_NAME || 'session',
    
    // Nama bot yang akan ditampilkan
    botName: process.env.BOT_NAME || 'BOT CHECKER BIO',
    
    // Foto untuk command start (URL gambar)
    photoStart: process.env.PHOTO_START || 'https://files.catbox.moe/allbl7.jpg',
    
    // Foto untuk broadcast (URL gambar)
    photoBroadcast: process.env.PHOTO_BROADCAST || 'https://files.catbox.moe/allbl7.jpg',

    // ==============================
    // 🔐 MANDATORY GROUP CONFIGURATION
    // ==============================
    
    // ID Group yang wajib dijoin (format: -1001234567890)
    // Cara dapatkan ID: 
    // 1. Tambahkan bot @RawDataBot ke group
    // 2. Forward pesan dari group ke @RawDataBot
    // 3. Cari "chat" -> "id"
    mandatoryGroupId: process.env.MANDATORY_GROUP_ID || -1003210727872,
    
    // Username group (jika ada, format: @namagrup)
    mandatoryGroupUsername: process.env.MANDATORY_GROUP_USERNAME || '@FOR ABOUT CHECK BIO🧾',
    
    // Link invite group (buat link permanen di settings group)
    mandatoryGroupLink: process.env.MANDATORY_GROUP_LINK || 'https://t.me/grupcekbio',
    
    // Nama group yang ditampilkan ke user
    mandatoryGroupName: process.env.MANDATORY_GROUP_NAME || 'GROUP PREMIUM BIO CHECKER',

    // ==============================
    // ⚙️ SYSTEM CONFIGURATION
    // ==============================
    
    // Max nomor per request cekbio
    maxNumbersPerRequest: parseInt(process.env.MAX_NUMBERS_PER_REQUEST) || 100,
    
    // Max nomor per file txt
    maxNumbersPerFile: parseInt(process.env.MAX_NUMBERS_PER_FILE) || 500,
    
    // Delay antara proses (dalam milidetik)
    processingDelay: parseInt(process.env.PROCESSING_DELAY) || 500,
    
    // Auto backup interval (dalam menit)
    autoBackupInterval: parseInt(process.env.AUTO_BACKUP_INTERVAL) || 60,

    // ==============================
    // 📊 PERFORMANCE CONFIGURATION
    // ==============================
    
    // WhatsApp connection timeout (dalam detik)
    waConnectionTimeout: parseInt(process.env.WA_CONNECTION_TIMEOUT) || 30,
    
    // Max retry untuk koneksi WhatsApp
    waMaxRetries: parseInt(process.env.WA_MAX_RETRIES) || 5,
    
    // Delay antara retry (dalam detik)
    waRetryDelay: parseInt(process.env.WA_RETRY_DELAY) || 10,

    // ==============================
    // 🎨 CUSTOMIZATION
    // ==============================
    
    // Custom welcome message
    welcomeMessage: process.env.WELCOME_MESSAGE || `
Selamat datang di Premium Bio Bot! 🚀

Saya adalah bot cek bio WhatsApp dengan akurasi 99% yang sudah terbukti. Gunakan saya untuk mengecek bio WhatsApp dengan mudah dan cepat.

🔥 Fitur Unggulan:
• Cek Bio WhatsApp (99% Akurat)
• Cek Nomor Terdaftar
• Support File TXT
• Hasil Detail & Rapih

📊 Statistik Real-time
👑 Akses Premium Available
    `,
    
    // Custom broadcast message template
    broadcastTemplate: process.env.BROADCAST_TEMPLATE || `
📢 *BROADCAST MESSAGE*

{message}

────────────────────
💫 *{botName}*
⏰ {timestamp}
    `,

    // ==============================
    // 🔒 SECURITY CONFIGURATION
    // ==============================
    
    // Enable/disable public access
    publicAccess: process.env.PUBLIC_ACCESS === 'true' || false,
    
    // Auto remove inactive users (dalam hari)
    removeInactiveUsers: parseInt(process.env.REMOVE_INACTIVE_USERS) || 7,
    
    // Max commands per minute per user
    maxCommandsPerMinute: parseInt(process.env.MAX_COMMANDS_PER_MINUTE) || 50,

    // ==============================
    // 🌐 SERVER CONFIGURATION
    // ==============================
    
    // Port untuk web server (jika ada)
    port: parseInt(process.env.PORT) || 3000,
    
    // Webhook URL (untuk production)
    webhookUrl: process.env.WEBHOOK_URL || '',
    
    // Log level: 'debug', 'info', 'warn', 'error'
    logLevel: process.env.LOG_LEVEL || 'info',

    // ==============================
    // 💰 PREMIUM CONFIGURATION
    // ==============================
    
    // Harga premium (jika ada sistem payment)
    premiumPrice: process.env.PREMIUM_PRICE || 'Rp 20.000 permanen',
    
    // Durasi premium (dalam hari)
    premiumDuration: parseInt(process.env.PREMIUM_DURATION) || 99999,
    
    // Channel promo/update
    promoChannel: process.env.PROMO_CHANNEL || '@FOR ABOUT CHECK BIO🧾',

    // ==============================
    // 📞 SUPPORT CONFIGURATION
    // ==============================
    
    // Contact support
    supportContact: process.env.SUPPORT_CONTACT || '@near4119',
    
    // Channel tutorial
    tutorialChannel: process.env.TUTORIAL_CHANNEL || '@FOR ABOUT CHECK BIO🧾',
    
    // Group diskusi
    discussionGroup: process.env.DISCUSSION_GROUP || '@FOR ABOUT CHECK BIO🧾',

    // ==============================
    // 🎯 FEATURE TOGGLE
    // ==============================
    
    // Enable/disable features
    features: {
        // Fitur utama
        cekBio: process.env.FEATURE_CEKBIO !== 'true',
        cekNo: process.env.FEATURE_CEKNO !== 'true',
        cekBioTxt: process.env.FEATURE_CEKBIOTXT !== 'true',
        
        // Fitur admin
        broadcast: process.env.FEATURE_BROADCAST !== 'true',
        backup: process.env.FEATURE_BACKUP !== 'true',
        stats: process.env.FEATURE_STATS !== 'true',
        
        // Fitur premium
        premiumSystem: process.env.FEATURE_PREMIUM !== 'true',
        autoCleanup: process.env.FEATURE_AUTO_CLEANUP !== 'true',
        
        // Security features
        mandatoryGroup: process.env.FEATURE_MANDATORY_GROUP !== 'true',
        rateLimit: process.env.FEATURE_RATE_LIMIT !== 'true'
    },

    // ==============================
    // 📱 WHATSAPP CONFIGURATION
    // ==============================
    
    // Browser info untuk WhatsApp Web
    browser: ["Ubuntu", "Chrome", "20.0.04"],
    
    // Mark online saat connect
    markOnlineOnConnect: false,
    
    // Generate high quality link preview
    generateHighQualityLinkPreview: true,
    
    // Sync full history
    syncFullHistory: true,

    // ==============================
    // 🗃️ DATABASE CONFIGURATION
    // ==============================
    
    // Path untuk file database
    databasePath: process.env.DATABASE_PATH || './data',
    
    // Auto backup ke cloud (jika ada)
    cloudBackup: {
        enabled: process.env.CLOUD_BACKUP_ENABLED === 'true' || false,
        provider: process.env.CLOUD_BACKUP_PROVIDER || 'google_drive',
        folderId: process.env.CLOUD_BACKUP_FOLDER_ID || ''
    },

    // ==============================
    // 🔔 NOTIFICATION CONFIGURATION
    // ==============================
    
    // Notifikasi error ke owner
    notifyOnError: process.env.NOTIFY_ON_ERROR === 'true' || true,
    
    // Notifikasi WhatsApp connection status
    notifyWAStatus: process.env.NOTIFY_WA_STATUS === 'true' || true,
    
    // Notifikasi user growth
    notifyUserGrowth: process.env.NOTIFY_USER_GROWTH === 'true' || true
};

// ==============================
// 🛠️ HELPER FUNCTIONS
// ==============================

// Validasi config
function validateConfig() {
    const required = ['telegramBotToken', 'ownerId'];
    const missing = required.filter(field => !module.exports[field]);
    
    if (missing.length > 0) {
        console.error('❌ CONFIG ERROR: Field berikut harus diisi:', missing.join(', '));
        console.log('💡 Tips: Isi field tersebut di file config.js atau set environment variables');
        return false;
    }
    
    if (module.exports.telegramBotToken === 'YOUR_BOT_TOKEN_HERE') {
        console.error('❌ CONFIG ERROR: Telegram Bot Token belum diisi!');
        console.log('💡 Dapatkan token dari @BotFather di Telegram');
        return false;
    }
    
    return true;
}

// Get environment info
function getEnvironment() {
    return {
        nodeEnv: process.env.NODE_ENV || 'development',
        timestamp: new Date().toISOString(),
        configVersion: '2.0'
    };
}

// Export helper functions
module.exports.validateConfig = validateConfig;
module.exports.getEnvironment = getEnvironment;

// Log config status
console.log('⚙️  Config loaded:', getEnvironment());
if (!validateConfig()) {
    console.log('🚨 Silakan perbaiki config sebelum menjalankan bot!');
}