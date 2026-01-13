import express from "express";
import cors from "cors";
import inmovillaRoutes from "./routes/inmovilla.routes.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use("/api/inmovilla", inmovillaRoutes);

export default app;
