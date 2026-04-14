const mongoose = require('mongoose');

const clubSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    category: { type: String, required: true },
    image: { type: String, default: '' },
    meetingDay: { type: String, default: '' },
    meetingLocation: { type: String, default: '' },
    members: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }],
    officers: [
      {
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
        role: { type: String },
        name: { type: String },
      },
    ],
    upcomingMeetings: [
      {
        title: String,
        date: Date,
        time: String,
        location: String,
      },
    ],
  },
  { timestamps: true }
);

module.exports = mongoose.model('Club', clubSchema);
