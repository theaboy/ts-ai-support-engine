import express from "express";
import messageRoute from "./routes/message";

const app = express();

app.use(express.json());

app.get("/", (_req, res) => {
  res.send("API is running");
});

app.use("/message", messageRoute);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});