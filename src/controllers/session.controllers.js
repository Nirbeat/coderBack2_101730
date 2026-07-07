import userModel from "../models/user.model.js";
import { createHash, isValidPassword, signToken } from "../utils.js";

// export async function register(req, res, next) {
//     try {
//         const { email, password } = req.body;
//         const hashedPassword = await createHash(password);
//         const newUser = await userModel.create({ email, password: hashedPassword });
//         res.status(201).json({ newUser });
//     } catch (error) {
//         if (error.code == 11000) {
//             res.status(409).json({ error: "el usuario ya existe" });
//         }
//         else {
//             res.status(406).json({ error: error.errors.email.message });
//         }
//     }

// }
export async function register(req, res, next) {
    res.status(201).json({ message: "usuario creado exitosamente", user: req.user })
}

export async function login(req, res, next) {
    try {
        const { user } = req;

        const { password } = req.body;

        if (await isValidPassword(password, user.password)) {
            const sessionData = {
                email: user.email,
                role: user.role
            }

            //TODO: secret -> guardar en variables de entorno 
            //TODO: expiresIn -> guardar en variables de entorno 

            const token = signToken(sessionData);
            res.cookie("jwt", token, { signed: true, httpOnly: true, maxAge: 60000 }).status(200).json(token);
        } else {
            res.status(401).json({ message: "credenciales inválidas" });

        }
    } catch (error) {
        res.status(401).json({ error: error.message });
    }
}

export async function current(req, res, next) {
    try {
        res.status(200).json({ data: req.user });
    } catch (error) {
        res.status(500).json({ error: error });
    }

}