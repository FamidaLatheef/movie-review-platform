const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  email: String,
  password: String,
  profilePic: String,
  joinDate: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);
