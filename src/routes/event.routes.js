import { Router } from "express";
import {
    createEvent,
    deleteEvent,
    getAll,
    getEvent,
    updateEvent
} from "../controllers/event.controllers.js";
import { validToken, autorizedRoles } from "../middlewares/session.middlewares.js";
import { validateAdminOrOwner  } from "../middlewares/event.middlewares.js";

const router = Router();

router.get("/", getAll);
router.get("/:eid", getEvent);


/** 
 * en cada ruta el mismo middleware
 */
/*
router.post("/", 
    validToken , 
    autorizedRoles(['admin','organizer']), 
    createEvent);


router.put("/:eid",
    validToken, 
    validateAdminOrOwner,  
    updateEvent);

router.delete("/:eid", deleteEvent);
*/

/** 
 * defino una sola vez el middleware, aplica para todas las rutas definidas
 * debajo de la instrucción router.use
 */

router.use( validToken );

router.post("/", 
    autorizedRoles(['admin','organizer']), 
    createEvent);


router.put("/:eid",
    validateAdminOrOwner,  
    updateEvent);

router.delete("/:eid", deleteEvent);


export default router;