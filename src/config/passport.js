import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { createHash } from "../utils.js";
import userModel from "../models/user.model.js";
import { signToken, isValidPassword } from "../utils.js";

const registerConfig = {
    usernameField: "email",
    passwordField: "password",
    passReqToCallback: true,
    session: false
}

const loginConfig = {
    usernameField: "email",
    passwordField: "password",
    session: false
}

async function registerCallback(req, username, password, done) {
    try {
        const { first_name, last_name } = req.body;
        const hashedPassword = await createHash(password);
        const user = await userModel.create({ email: username, password: hashedPassword, first_name, last_name });
        // res.status(201).json({ newUser });
        done(null, user);
    } catch (error) {
        if (error.code == 11000) {
            done(error, false);
            // res.status(409).json({ error: "el usuario ya existe" });
        }
        else {
            done(error.message, false);
        }
    }
}

async function loginCallback(username, password, done) {
    try {
        const user = await userModel.findOne({ email: username });
        if (user == null) done(null, false);

        if (await isValidPassword(password, user.password)) {
            const sessionData = {
                email: user.email,
                role: user.role,
                first_name: user.first_name,
                last_name: user.last_name
            }

            //TODO: secret -> guardar en variables de entorno 
            //TODO: expiresIn -> guardar en variables de entorno 

            const token = signToken(sessionData);
            done(null, token);
            // res.cookie("jwt", token, { signed: true, httpOnly: true, maxAge: 60000 }).status(200).json(token);
        } else {
            // res.status(401).json({ message: "credenciales inválidas" });
            done(null, false);
        }

    } catch (error) {
        // res.status(401).json({ error: error.message });
        done(error, false);
    }
}

export function initializePassport() {
    passport.use("register", new LocalStrategy(registerConfig, registerCallback));
    passport.use("login", new LocalStrategy(loginConfig, loginCallback));
}

