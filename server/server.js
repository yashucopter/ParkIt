import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import {connectdb} from "./database.js";
import path from "path";

// routers
import authRouter from "./routes/auth.js";
import usersRouter from "./routes/users.js";
import parkingRouter from "./routes/parking.js";
import bookingRouter from "./routes/booking.js";
import adminRouter from "./routes/admin.js";

const app = express();
const PORT = 3000;

app.use("/uploads", express.static(path.join(process.cwd(), "uploads"))); // expose static image files (profiles) stored in /uploads
app.use(express.json()); // json compatibility
app.use(express.urlencoded({ extended: true })); // encoded url suppport (curl compatible)
app.use(cookieParser()); // parse token cookies sent by client
app.use(cors({
    origin: "http://localhost:5173", // Vite dev server
    credentials: true,
}));

app.use("/api/auth", authRouter);
app.use("/api/users", usersRouter);
app.use("/api/parking", parkingRouter);
app.use("/api/booking", bookingRouter);
app.use("/api/admin", adminRouter);

await connectdb();
app.listen(PORT, () => {
    console.log(`server is live on http://localhost:${PORT}/api`);
})
