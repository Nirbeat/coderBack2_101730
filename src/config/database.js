import { connect } from "mongoose";
import { env } from "./env.js";

export async function dbConnection() {
    await connect(env.MONGO_URL);
}