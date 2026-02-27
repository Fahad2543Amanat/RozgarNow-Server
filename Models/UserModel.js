const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  role: {
    type: String,
    enum: ['worker', 'employer'],
    required: true
  },
  fullName: {
    type: String,
    required: true,
    trim: true
  },
  phone: {
    type: String,
    required: true,
    unique: true,
    match: /^[0-9]{11}$/ // 11 digits
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  cnic: {
    type: String,
    required: function () {
      return this.role === 'worker';
    },
    unique: function () {
      return this.role === 'worker';
    },
    match: /^[0-9]{5}-[0-9]{7}-[0-9]$/
  },
  dob: {
    type: Date,
    required: function () {
      return this.role === 'worker';
    }
  },
  city: {
    type: String,
    required: true
  },
  area: {
    type: String,
    required: true
  },

  // ✅ Worker Fields
  jobCategory: {
    type: String,
    required: function () {
      return this.role === 'worker';
    }
  },
  experience: {
    type: Number,
    required: function () {
      return this.role === 'worker';
    },
    min: 0
  },

  // ✅ Employer Fields
  companyName: {
    type: String,
    required: function () {
      return this.role === 'employer';
    }
  },
  workType: {
    type: String,
    required: function () {
      return this.role === 'employer';
    }
  },

}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
