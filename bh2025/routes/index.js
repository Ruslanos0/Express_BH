var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});

/* Kvazar*/
router.get('/kvazar', function(req, res, next) {
    res.send("<h1>Страница Квазара</h1>")
});

/* Gargantua*/
router.get('/Gargantua', function(req, res, next) {
    res.send("<h1>Страница Гаргантюа</h1>")
    });

    /*real*/
router.get('/Real_hole', function(req, res, next) {
    res.send("<h1>Страница Настоящей черной дыры</h1>")
    });

module.exports = router;    