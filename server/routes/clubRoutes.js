const express = require('express');
const router = express.Router();
const { getClubs, getClub, joinClub, leaveClub } = require('../controllers/clubController');
const { protect } = require('../middleware/auth');

router.get('/', getClubs);
router.get('/:id', getClub);
router.post('/:id/join', protect, joinClub);
router.post('/:id/leave', protect, leaveClub);

module.exports = router;
