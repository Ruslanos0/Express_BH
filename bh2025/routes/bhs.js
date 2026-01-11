var express = require('express');
var router = express.Router();
var bh = require('../models/bh').bh;
/* GET users listing. */
router.get('/', function(req, res, next) {
  res.send('Новый маршрутизатор, для маршрутов, начинающихся с bhs');
});

router.get("/:nick", async function(req, res, next) {

   var bhs = await bh.find({nick: req.params.nick});

   console.log(bhs)
   if(!bhs.length) return next(new Error("Нет такого вида черной дыры"))
       var bh = bhs[0];
       res.render('bh', {
           title: bh.title,
           picture: bh.avatar,
           desc: bh.desc

       })

});

module.exports = router;