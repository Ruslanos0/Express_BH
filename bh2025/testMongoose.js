const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

const bh = mongoose.model('bh', { name: String });

var bhs = new bh({ name: 'Квазар' });
bhs.save().then(() => console.log('spin'));