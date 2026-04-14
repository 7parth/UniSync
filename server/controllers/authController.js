const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (id) =>
  jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: '30d' });

const register = async (req, res) => {
  try {
    const { name, email, password, department, year } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email and password are required' });
    }
    if (await User.findOne({ email })) {
      return res.status(400).json({ message: 'Email already registered' });
    }
    // Let the User model's pre('save') hook handle password hashing
    const user = await User.create({ name, email, password, department, year });
    const token = generateToken(user._id);
    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      department: user.department,
      year: user.year,
      token,
    });
  } catch (err) {
    console.error('[register] full error:', err);
    res.status(500).json({ message: err.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }
    const user = await User.findOne({ email });
    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }
    res.json({
      _id: user._id,
      name: user.name,
      email: user.email,
      department: user.department,
      year: user.year,
      avatar: user.avatar,
      token: generateToken(user._id),
    });
  } catch (err) {
    console.error('[login]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user._id)
      .populate('clubs', 'name category image')
      .populate('registeredEvents', 'title date location');
    res.json(user);
  } catch (err) {
    console.error('[getMe]', err.message);
    res.status(500).json({ message: err.message });
  }
};

const updateProfile = async (req, res) => {
  try {
    const { name, department, year, avatar } = req.body;
    const user = await User.findByIdAndUpdate(
      req.user._id,
      { name, department, year, avatar },
      { new: true, runValidators: true }
    ).select('-password');
    res.json(user);
  } catch (err) {
    console.error('[updateProfile]', err.message);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { register, login, getMe, updateProfile };
