const logger = (req, res, next) => {
  const timestamp = Date.now();
  console.log(`[${timestamp}] ${req.method} ${req.url}`);
  next();
};

module.exports = logger;
