import { Schema, Types, model } from "mongoose";

const ticketSchema = new Schema({
    user: {
        type: Types.ObjectId,
        ref: "user"
    },
    event: {
        type: Types.ObjectId,
        ref: "event"
    },
    status:{
        type: String,
        enum:['active','cancelled'],
        default:'active'
    },
    quantity:{
        type:Number,
        default:1, 
        min:1
    },
    code:{
        type:String,
        unique:true
    },
    cancelledAt:{
        type:Date,
        default:null
    }

});

const ticketModel = model("ticket", ticketSchema);

export default ticketModel;