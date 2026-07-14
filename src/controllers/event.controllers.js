import eventModel from "../models/event.model.js";
import userModel from "../models/user.model.js";

export async function getAll(req, res) {

}

export async function getEvent(req, res) {

}


export async function createEvent(req, res) {

    try{

        const { name, date, place, price, capacity, status } = req.body;
        const user = await userModel.findOne({ email: req.user.email });

        const event = await eventModel.create({
            name: name,
            date: date,
            place : place,
            price : price,
            capacity: capacity,
            status: status,
            organizer: user._id
        });

        res.status(201).json({data: event})


    }
    catch( error ){

        res.status(500).json({error:error.toString()});

    }

}

/**
 * 
 * @param {import("express").Request} req 
 * @param {*} res 
 */
export async function updateEvent(req, res) {
    try{

        const event = await eventModel.findById( req.params.eid );

        res.status(200).json({data:event});

    }
    catch( error ){
        res.status(500).json({error:error.toString()} )
    }
}

export async function deleteEvent(req, res) {

}