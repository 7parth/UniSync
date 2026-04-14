const Club = require('../models/Club');
const User = require('../models/User');

const getClubs = async (req, res) => {
  try {
    const { category, search } = req.query;
    const filter = {};
    if (category && category !== 'all') filter.category = category;
    if (search) filter.name = { $regex: search, $options: 'i' };
    const clubs = await Club.find(filter).select('-officers');
    res.json(clubs);
  } catch (err) {
    console.error('[getClubs]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const getClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id).populate('members', 'name avatar');
    if (!club) return res.status(404).json({ message: 'Club not found' });
    res.json(club);
  } catch (err) {
    console.error('[getClub]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const joinClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) return res.status(404).json({ message: 'Club not found' });

    if (club.members.includes(req.user._id)) {
      return res.status(400).json({ message: 'Already a member' });
    }

    club.members.push(req.user._id);
    await club.save();

    await User.findByIdAndUpdate(req.user._id, {
      $addToSet: { clubs: club._id },
    });

    res.json({ message: 'Joined successfully', memberCount: club.members.length });
  } catch (err) {
    console.error('[joinClub]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const leaveClub = async (req, res) => {
  try {
    const club = await Club.findById(req.params.id);
    if (!club) return res.status(404).json({ message: 'Club not found' });

    club.members = club.members.filter((m) => m.toString() !== req.user._id.toString());
    await club.save();

    await User.findByIdAndUpdate(req.user._id, {
      $pull: { clubs: club._id },
    });

    res.json({ message: 'Left club', memberCount: club.members.length });
  } catch (err) {
    console.error('[leaveClub]', err.message);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { getClubs, getClub, joinClub, leaveClub };
