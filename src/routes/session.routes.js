import { Router } from "express";
import { login, register, current } from "../controllers/session.controllers.js";
import { userExists, validToken } from "../middlewares/session.middlewares.js";
import passport from "passport";

const router = Router();

router.post("/register",
    passport.authenticate("register", { session: false, passReqToCallback: true }),
    register
);

router.post("/login",
    passport.authenticate("login", { session: false, passReqToCallback: true }),
    async (req, res, next) => {
       // res.cookie("jwt", req.user, { signed: true, maxAge: 60000, httpOnly: true }).json({ data: req.user });
        res.cookie("jwt", req.user, { signed: true, httpOnly: true, maxAge: 3600000 , expires: new Date(Date.now() + 3600000) }).status(200).json({ data: req.user });
        //console.log(req.user);
    }
);

router.get("/current", validToken, current);

export default router;