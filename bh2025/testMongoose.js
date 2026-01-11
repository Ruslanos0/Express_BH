
const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2025');


var bh = require('./models/bh.js').bh


var bh = new bh({

   title: "Квазар",
   nick: "kvazar",

})
bh.save();