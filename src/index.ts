import cors from "cors";
import dotenv from "dotenv";
import express, { Application, Request, Response } from "express";
import { connectDatabase } from "./config/db";
import { errorHandler, notFoundHandler } from "./middleware/error";
import sessionRoutes from "./routes/session_routes";
import { successResponse } from "./utils/responseHandler";

dotenv.config();

const app: Application = express();
const port = Number(process.env.PORT ?? 5000);

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/health", (_req: Request, res: Response) => {
  successResponse(res, "Service is healthy", {
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
  });
});

app.use("/", sessionRoutes);

app.use(notFoundHandler);
app.use(errorHandler);

const bootstrap = async (): Promise<void> => {
  await connectDatabase();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

void bootstrap();
