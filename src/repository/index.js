import EventRepository from "./EventRepository.js";
import EventDAO from "../models/MongoDao/EventDAO.js";
import UserDAO from "../models/MongoDao/UserDAO.js";

export const EvRepository = new EventRepository(EventDAO, UserDAO);