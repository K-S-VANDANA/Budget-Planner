const express = require('express');
const router = express.Router();
const controller = require('../controllers/travelController');

router.post('/generate', controller.generateTrip);
router.get('/heritage', controller.getHeritage);
router.get('/heritage/:id', controller.getHeritageById);

module.exports = router;
