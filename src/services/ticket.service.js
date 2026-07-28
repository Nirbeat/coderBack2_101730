import ticketModel from "../models/ticket.model.js";
import userModel from "../models/user.model.js";
import {enviarMail} from "../services/mail.service.js";

import { getEventByIdService  } from "../services/event.service.js";


//TODO: Mejorar el formato del código generado
function generateTicketCode(){
    return( "TICKET-" + Math.random().toString() );
}

export async function getAllTicketsService(req, res) {

}

export async function getMyTicketsService(req, res) {

}

export async function getTicketByIdService(req, res) {

}

// EVENTO CUMPLA CIERTAS CONDICIONES
// VALIDACIONES PROPIAS DEL TICKET / USUARIO
/**
 * 
 * @param {import("express").Request} req 
 * @param {*} res 
 */

//migrar al service
export async function purchaseTicketService( req ){

    // todas las validaciones del Evento, crearlas en una función dentro del Service del Evento
    
    /**
     * 1.- validar existencia, estado, disponibilidad, etc del Evento, lo hacemos en el Evento Service
     * 2.- podriamos validar que no se superpongan horarios y fechas del usuario
     * 
     * 3.- crear el código de ticket 
     * 4.- mandar el mail de notificacion
     */
    
    try{

        const event = await getEventByIdService( req );
        const user = await userModel.findOne({email:req.user.email});

        const { quantity } = req.body;

        //validar que sea un numero entero mayor a cero

        if( event == null ) throw new Error("el evento no existe"); 
        if( user == null ) throw new Error("el Usuario no existe"); 


        const ticket = await ticketModel.create({

            user: user,
            event: event,
            status: 'active',
            quantity: quantity,
            code: generateTicketCode()
        });

        await enviarMail( user.email, "Gracias por tu compra", `<h1>Tu ticket ${ticket.code}</h1>` , '' );

        return ticket;
    }
    catch( error ){

        throw error;
    }


    

}

//cambiar el estado a cancelled y actualizar la fecha de cancelación
export async function cancelTicketService(req) {

}