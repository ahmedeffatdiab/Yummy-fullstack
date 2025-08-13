const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  username:{
    type:String,
    required:[true,"username is required"],
    minlength:[3,"username must be at least 3 characters"]
  },
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    match: [/^\S+@\S+\.\S+$/, 'Email format is invalid'],
  },
  password: {
    type: String,
    required: [true, 'Password is required'],
    minlength: [6, 'Password must be at least 6 characters'],
  },
    isAdmin: {
    type: Boolean,
    default: false,
  },
  subscription: {
    id: String,
    duration: String,
    expiresAt: Date,
  },
});

module.exports = mongoose.model('User', UserSchema);
