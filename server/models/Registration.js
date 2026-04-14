const mongoose = require('mongoose');

const registrationSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    department: { type: String },
    year: { type: String },
    ticketId: { type: String, unique: true },
  },
  { timestamps: true }
);

registrationSchema.pre('save', function (next) {
  if (!this.ticketId) {
    this.ticketId = `SF-${Date.now()}-${Math.floor(Math.random() * 9000 + 1000)}`;
  }
  next();
});

module.exports = mongoose.model('Registration', registrationSchema);
