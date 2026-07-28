import userModel from "../models/user.model.js";
import eventModel from "../models/event.model.js";
import { validateDate } from "../utils.js";

export async function getAllService(req) {
    const filter = {};

    if (req.query.category) {
        let category = req.query.category
        // revisar este caso
        category[0] = category[0].toUpperCase();
        console.log(req.query.category);
        filter.category = req.query.category;
    }

    if (req.query.place) {
        filter.place = req.query.place
    }
    return await eventModel.find(filter).populate("organizer", "id_ first_name last_name");
}

export async function createEventService(req) {
    const { name, date, place, price, capacity, status, category } = req.body;

    validateDate(date);

    const user = await userModel.findOne({ email: req.user.email });

    const event = await eventModel.create({
        name: name,
        date: date,
        place: place,
        price: price,
        capacity: capacity,
        status: status,
        organizer: user._id,
        category: category
    });

    return event;
}

export async function updateEventService(req) {
    const event = await eventModel.findById(req.params.eid);
    validateDate(event.date);
    await event.updateOne(req.body, { new: true });
    await event.save();
    return event;
}

export async function deleteEventService(req) {
    const event = req.event;
    console.log(event);

    // no hace falta el .save() solo hay que ponerle el await al deleteOne
    await event.deleteOne();
    return event;
}

export async function getEventByIdService(req) {
    const event = await eventModel.findById(req.params.eid).populate("organizer");
    if (event == null) throw new Error("el evento no existe");
    else return event;
}