const mongoose = require('mongoose');
const validator = require('validator');
const bcrypt = require('bcryptjs');
const { number, object, string } = require('joi');
var Schema = mongoose.Schema;
const crypto = require('crypto');


const UsersSchema = new mongoose.Schema({
  first_name: {
    type:String,
    required: [true, 'Please provide first name'],
    minlength: 3,
    maxlength: 50,
  },
  last_name: {
    type:String,
    required: [true, 'Please provide last name'],
    minlength: 3,
    maxlength: 50,
  },
  mobile: {
    type: Number,
    required: [true, 'Please provide mobile'],
    minlength: 10,
    maxlength: 10,
  },  
  email: {
    type: String,
    unique: true,
    required: [true, 'Please provide email'],
    validate: {
      validator: validator.isEmail,
      message: 'Please provide valid email',
    },
  },
  DOB: {
    type: String,
    required: [true, 'Please provide DOB'],
  },
  Gender: {
    type: String,
    required: [true, 'Please provide gender'],
  },
  password: {
    type: String,
    required: [true, 'Please provide password'],
    minlength: 6,
  },
 
}, {
  timestamps: true,
  versionKey: false
});


UsersSchema.pre('save', async function () {
 
  if (!this.isModified('password')) return;
  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

UsersSchema.methods.comparePassword = async function (canditatePassword) {
  const isMatch = await bcrypt.compare(canditatePassword, this.password);
  return isMatch;
};

module.exports = mongoose.model('Users', UsersSchema);
