import express, { Application } from "express";
import cors from "cors";
import dotenv from "dotenv";
import sequelize from "./config/db";
import tasksRoutes from "./routes/tasksRoutes";
import categoreisRoutes from "./routes/categoreisRoutes";
import "./model/Associations";

dotenv.config();

const app: Application = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use("/tasks", tasksRoutes);
app.use("/categories", categoreisRoutes);

const startServer = async () => {
  try {
    await sequelize.authenticate();
    console.log("Connected to Database via Sequelize (TS)!");

    app.listen(port, () => {
      console.log(`Server is running on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to connect to the database:", error);
  }
};

startServer();
