import express from "express";
import { env } from "./config/env.js";
import { dbConnection } from "./config/database.js";
import cookieParser from "cookie-parser";
import eventRouter from "./routes/event.routes.js";
import userRouter from "./routes/user.routes.js";
import ticketRouter from "./routes/ticket.routes.js";
import categoryRouter from "./routes/category.routes.js";
import sessionRouter from "./routes/session.routes.js";
import { initializePassport } from "./config/passport.js";
import passport from "passport";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser(env.COOKIE_SECRET));

initializePassport();
app.use(passport.initialize());
// Routes
app.use("/api/events", eventRouter);
app.use("/api/users", userRouter);
app.use("/api/tickets", ticketRouter);
app.use("/api/sessions", sessionRouter);
app.use("/api/categories", categoryRouter);


app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
    dbConnection()
        .then(() => console.log("Database connected"))
        .catch((err) => console.log(err));
});
