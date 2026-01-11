const mongoose = require('mongoose');
mongoose.connect('mongodb://127.0.0.1:27017/testMongoose2024');

var schema = mongoose.Schema({ name: String })
schema.methods.shh = function(){

   console.log(this.name + "Шшшш")

}
const bh = mongoose.model('bh', schema);

const spin = new bh({ name: 'Квазар' });

spin.save().then(() => spin.bah());