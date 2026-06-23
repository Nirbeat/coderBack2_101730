import express from "express";
import { env } from "./config/env.js";
import { dbConnection } from "./config/database.js";
import eventRouter from "./routes/event.routes.js";
import userRouter from "./routes/user.routes.js";
import ticketRouter from "./routes/ticket.routes.js";
import sessionRouter from "./routes/session.routes.js";

const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use("/api/events", eventRouter);
app.use("/api/users", userRouter);
app.use("/api/tickets", ticketRouter);
app.use("/api/sessions", sessionRouter);


app.listen(env.PORT, () => {
    console.log(`Server running on port ${env.PORT}`);
    dbConnection()
        .then(() => console.log("Database connected"))
        .catch((err) => console.log(err));
});
