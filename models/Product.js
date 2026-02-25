const mongoose = require('mongoose');
var Schema = mongoose.Schema;



const ProductSchema = new mongoose.Schema({
  user_id: {
    type:String,
  },
  product_name: {
    type:String,
  },
  description: {
    type: String,
  },
  amount: {
    type: Number,  
  },
  quantity: {
    type: Number,
  },
}, {
  timestamps: true,
  versionKey: false
});


module.exports = mongoose.model('Product', ProductSchema);
