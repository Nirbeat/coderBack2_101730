import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";
import { verifyToken } from "../utils.js";


export async function userExists(req, res, next) {

    console.log("middleware");

    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (user == null) res.status(401).json({ error: "el usuario no existe" });
    req.user = user;
    next();
}

export async function validToken(req, res, next) {

    console.log("middleware token ");
    try {
        const { jwt } = req.signedCookies;
        // aca vamos a reemplazar por lectura de la cookie
        const token = verifyToken(jwt);
        req.user = token;
        next();
    } catch (error) {
        res.status(500).json({ error: error });
    }

}