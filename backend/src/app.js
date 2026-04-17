import express from "express";
import dotenv from "dotenv";
dotenv.config();
import cors from "cors";
import certificateRoutes from "./routes/certificate.routes.js";

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/certificate", certificateRoutes);

app.get("/", (req, res) => {
    res.send("API is running...");
});

export default app;