var express = require('express');
var router = express.Router();
var bh = require('../models/bh').bh;
var checkAuth = require("../middlewares/checkAuth.js");
router.get("/:nick", checkAuth , async function(req, res, next) {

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