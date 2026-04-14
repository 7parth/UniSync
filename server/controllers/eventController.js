const Event = require('../models/Event');
const Registration = require('../models/Registration');
const User = require('../models/User');

const getEvents = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (search) filter.title = { $regex: search, $options: 'i' };
    const events = await Event.find(filter).sort({ date: 1 });
    res.json(events);
  } catch (err) {
    console.error('[getEvents]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const getEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id).populate('registrations', 'name avatar');
    if (!event) return res.status(404).json({ message: 'Event not found' });
    res.json(event);
  } catch (err) {
    console.error('[getEvent]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const createEvent = async (req, res) => {
  try {
    const event = await Event.create({ ...req.body, organizer: req.user._id });
    res.status(201).json(event);
  } catch (err) {
    console.error('[createEvent]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.id);
    if (!event) return res.status(404).json({ message: 'Event not found' });

    const alreadyRegistered = await Registration.findOne({
      user: req.user._id,
      event: event._id,
    });
    if (alreadyRegistered) {
      return res.status(400).json({ message: 'Already registered', registration: alreadyRegistered });
    }

    if (event.registrations.length >= event.capacity) {
      return res.status(400).json({ message: 'Event is at full capacity' });
    }

    const { name, email, department, year } = req.body;
    const registration = await Registration.create({
      user: req.user._id,
      event: event._id,
      name,
      email,
      department,
      year,
    });

    event.registrations.push(req.user._id);
    if (event.registrations.length >= event.capacity) event.status = 'sold_out';
    await event.save();

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { registeredEvents: event._id },
    });

    res.status(201).json(registration);
  } catch (err) {
    console.error('[registerForEvent]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({ user: req.user._id }).populate('event');
    res.json(registrations);
  } catch (err) {
    console.error('[getMyRegistrations]', err.message);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getEvents, getEvent, createEvent, registerForEvent, getMyRegistrations };
