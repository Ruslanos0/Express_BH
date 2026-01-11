var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Express' });
});
router.get('/kvazar', function(req, res, next) {
    res.render('bh', {
        title: "Квазар",
        picture: "/images/kvaz_image3.png",
        desc: "Квазар — это сверхмассивная чёрная дыра в центре далёкой галактики, которая активно поглощает окружающее вещество. Падающее вещество разогревается и излучает огромное количество энергии (в сотни раз больше, чем вся наша галактика).редний котёнок в семье. Очень любит футбол. Любит бегать, прыгать и веселиться. Иногда делает такие вещи, что из них приходится выбираться всей семье. Одет в форму моряка."
    });
});

router.get('/Gargantua', function(req, res, next) {
    res.render('bh', {
        title: "Гаргантюа",
        picture: "/images/film_image2.png",
        desc: "Гаргантюа — это вымышленная сверхмассивная чёрная дыра в научно-фантастическом фильме «Интерстеллар»."
    });
});
    /*real*/

router.get('/Real_hole', function(req, res, next) {
    res.render('bh', {
        title: "Настоящая черная дыра",
        picture: "/images/real_image1.png",
        desc: "M87 - Сверхмассивная чёрная дыра в центре галактики, заснятая NASA в 2019 году."
    });
});

module.exports = router;    