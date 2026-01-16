import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

app.get("/health", (req: Request, res: Response) => {
  res.status(200).json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: Date.now(),
  });
});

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
