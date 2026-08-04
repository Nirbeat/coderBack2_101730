import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import { createHash } from "../utils.js";
import UserDAO from "../models/MongoDao/UserDAO.js";
import { signToken, isValidPassword } from "../utils.js";
import { SessionDataDTO } from "../models/dto/UserDTO.js";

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
        const user = await UserDAO.create({ email: username, password: hashedPassword, first_name, last_name });
        done(null, user);
    } catch (error) {
        if (error.code == 11000) {
            done(error, false);
        }
        else {
            done(error.message, false);
        }
    }
}

async function loginCallback(username, password, done) {
    try {
        const user = await UserDAO.findOne(username);
        console.log(user);

        if (user == null) done(null, false);

        if (await isValidPassword(password, user.password)) {
            // asi seria Mapper
            // const sessionData = new UserDTO(user).sessionData();
            const sessionData = new SessionDataDTO(user);
            const token = signToken(sessionData);
            done(null, token);
        } else {
            done(null, false);
        }

    } catch (error) {
        done(error, false);
    }
}

export function initializePassport() {
    passport.use("register", new LocalStrategy(registerConfig, registerCallback));
    passport.use("login", new LocalStrategy(loginConfig, loginCallback));
}

