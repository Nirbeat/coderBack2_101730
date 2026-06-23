import userModel from "../models/user.model.js";
import { createHash, isValidPassword } from "../utils.js";

export async function register(req, res, next) {

    try {
        const { email, password } = req.body;
        const hashedPassword = await createHash(password);
        const newUser = await userModel.create({ email, password: hashedPassword });
        res.status(201).json({ newUser });
    } catch (error) {
        if (error.code == 11000) {
            res.status(409).json({ error: "el usuario ya existe" });
        }
        else {
            res.status(406).json({ error: error.errors.email.message });
        }
    }

}

export async function login(req, res, next) {
    try {
        const { user } = req;
        if (isValidPassword(password, user.password)) {
            const sessionData = {
                email: user.email,
                role: user.role
            }
            res.status(200).json(sessionData);
        } else {
            res.status(401).json({ message: "credenciales inválidas" });

        }
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
}