const app = require("./src/app");
const connectDB = require("./src/config/db");
require("dotenv").config();

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
        console.log(`\n🚀 SquadUp API running on port ${PORT}`);
        console.log(`📖 Environment: ${process.env.NODE_ENV}`);
        console.log(`🔗 http://localhost:${PORT}/api/health\n`);
    });
  } catch (error) {
        console.error("❌ Failed to start server:", error.message);
        process.exit(1);
  }
};
 
startServer();