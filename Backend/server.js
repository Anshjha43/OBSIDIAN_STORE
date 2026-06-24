import app from "./src/app.js";
import connectDB from "./src/config/db.js";
import dns from "dns";

// Use Google DNS
dns.setServers(["8.8.8.8", "8.8.4.4"]);

const startServer = async () => {
  try {
    await connectDB();
    app.listen(3000, () => {
      console.log("Server is running on port 3000");
    });
  } catch (error) {
    process.exit(1);
  }
};

startServer();

//
