import EventDAO from "../models/MongoDao/EventDAO.js";
import UserDAO from "../models/MongoDao/UserDAO.js";
import { EvRepository } from "../repository/index.js"

import { validateDate } from "../utils.js";

export async function getAllService(req) {
    const filter = {};

    if (req.query.category) {
        let category = req.query.category
        category[0] = category[0].toUpperCase();
        filter.category = req.query.category;
    }

    if (req.query.place) {
        filter.place = req.query.place
    }
    return await EvRepository.findAll(filter);
}

export async function createEventService(req) {

    const { name, date, place, price, capacity, status, category } = req.body;

    validateDate(date);
    return await EvRepository.createEvent(
        req.user.email,
        name, date, place, price, capacity, status, category
    )

}

export async function updateEventService(req) {
    const event = await EventDAO.findById(req.params.eid);
    validateDate(event.date);
    await event.updateOne(req.body, { new: true });
    await event.save();
    return event;
}

export async function deleteEventService(req) {
    const event = req.event;
    await event.deleteOne();
    return event;
}

export async function getEventByIdService(req) {
    const event = await EventDAO.findById(req.params.eid)
    event.populate("organizer");
    if (event == null) throw new Error("el evento no existe");
    else return event;
}