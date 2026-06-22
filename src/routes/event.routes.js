import { Router } from "express";
import {
    createEvent,
    deleteEvent,
    getAll,
    getEvent,
    updateEvent
} from "../controllers/event.controllers.js";

const router = Router();

router.get("/", getAll);
router.get("/:eid", getEvent);

router.post("/:eid", createEvent);
router.put("/:eid", updateEvent);
router.delete("/:eid", deleteEvent);

export default router;