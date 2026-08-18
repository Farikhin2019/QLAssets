const config = {
  development: {
    port: process.env.PORT || 3000,
    jwtSecret: process.env.JWT_SECRET || 'dev-secret-key',
    jwtExpire: process.env.JWT_EXPIRE || '7d',
    uploadPath: process.env.UPLOAD_PATH || './uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760
  },
  production: {
    port: process.env.PORT || 8080,
    jwtSecret: process.env.JWT_SECRET,
    jwtExpire: process.env.JWT_EXPIRE || '7d',
    uploadPath: process.env.UPLOAD_PATH || '/var/uploads',
    maxFileSize: parseInt(process.env.MAX_FILE_SIZE) || 10485760
  }
};

module.exports = config[process.env.NODE_ENV || 'development'];
