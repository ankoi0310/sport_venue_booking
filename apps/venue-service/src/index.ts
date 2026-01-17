import express, { Request, Response } from "express";
import cors from "cors";
import morgan from "morgan";
import courtRouter from "./routes/court.route";
import venueRouter from "./routes/venue.route";

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan("dev"));

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

app.use("/venue", venueRouter);
app.use("/court", courtRouter);

const start = async () => {
  try {
    app.listen(8000, () => {
      console.log("Venue service is running on port 8000");
    });
  } catch (error) {
    console.log(error);
    process.exit(0);
  }
};

start();
