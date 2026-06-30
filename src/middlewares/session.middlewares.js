import userModel from "../models/user.model.js";
import jwt from "jsonwebtoken";


export async function userExists(req, res, next) {

    console.log( "middleware");

    const { email } = req.body;
    const user = await userModel.findOne({ email });
    if (user == null) res.status(401).json({ error: "el usuario no existe" });
    req.user = user;
    next();
}

export async function validToken(req, res, next ){
 
    console.log( "middleware token " );
    try{
    
        const token = jwt.verify( req.query.token , '123456' );
        req.userJWT = token;

        next();

    }catch( error ){
        res.status(500).json({error:error});
    }

}