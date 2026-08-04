class EventRepository {
    constructor(EventDAO, UserDAO) {
        this.EventDAO = EventDAO;
        this.UserDAO = UserDAO;
    }

    async findAll(filter) {
        return await this.EventDAO.find(filter);
    }

    async createEvent(email, name, date, place, price, capacity, status, category) {
        const user = await this.UserDAO.findOne(email);

        const event = await this.EventDAO.create({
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
}

export default EventRepository;