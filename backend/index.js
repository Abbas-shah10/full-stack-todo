import connectDB from "./db/connectDB.js";
import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import todoRoute from "./routes/todo.route.js";
import userRoute from "./routes/user.route.js";
import cookieParser from "cookie-parser";

const app = express();

dotenv.config();

//db connection
connectDB();

//middlewares
app.use(express.json());
app.use(cookieParser());
app.use(
  cors({
    origin: process.env.FRONTEND_URL,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

// routes
app.use("/todo", todoRoute);
app.use("/user", userRoute);

app.listen(3000, () => {
  console.log(`Server is Listening on Port:${3000}`);
});
