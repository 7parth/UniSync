const express = require('express');
const router = express.Router();
const {
  getEvents,
  getEvent,
  createEvent,
  registerForEvent,
  getMyRegistrations,
} = require('../controllers/eventController');
const { protect } = require('../middleware/auth');

router.get('/', getEvents);
router.get('/my-registrations', protect, getMyRegistrations);
router.get('/:id', getEvent);
router.post('/', protect, createEvent);
router.post('/:id/register', protect, registerForEvent);

module.exports = router;
