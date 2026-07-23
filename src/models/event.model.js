import { Schema, model, Types } from "mongoose";

const eventSchema = new Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    date: {
        type: Date,
        required: true
    },
    place: {
        type: String,
        required: true,
        trim: true
    },
    price: {
        type: Number,
        required: true,
        min: 0
    },
    capacity: {
        type: Number,
        required: true,
        min: 0
    },
    status: {
        type: Boolean,
        default: true
    },
    organizer: {
        type: Types.ObjectId,
        ref: "user"
    },
    category: {
        type: Types.ObjectId,
        // hacer modelo de categorias
        ref: "category"
    }
});
const eventModel = model("Event", eventSchema);
export default eventModel;