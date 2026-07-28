import nodemailer from 'nodemailer'
import { env } from './env.js';

/** se puede utilizar https://ethereal.email/ para generar SMTP de pruebas */

export const transporter = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port: env.SMTP_PORT,
    auth:{
        user: env.SMTP_USER,
        pass: env.SMTP_PASS
    }
});