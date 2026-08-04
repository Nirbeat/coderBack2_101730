import { Router } from "express";
import {
    getAllTickets,
    getMyTickets,
    getTicketById,
    purchaseTicket,
    cancelTicket
} from "../controllers/ticket.controllers.js";

import { validToken, autorizedRoles } from "../middlewares/session.middlewares.js";

const router = Router();

// devuelva todos los tickets del usuario - revisar middleware
router.get("/", autorizedRoles(['admin', 'organizer']), getAllTickets);
router.post("/:eid", validToken, purchaseTicket);
router.get("/my-tickets", validToken, getMyTickets);
router.get("/:tid", validToken, getTicketById);
router.patch("/:tid/:eid", validToken, cancelTicket);

export default router;