const express = require('express');
const router = express.Router();

//import the controller
const aboutController = require('../controllers/aboutController');
const travelController = require('../controllers/travelController');
const testimonialController = require('../controllers/testimonialController');
const homeController = require('../controllers/homeController');

module.exports = function(){
    router.get('/',homeController.homeInformation);
    router.get('/about',aboutController.aboutInformation);
    router.get('/travels',travelController.displayTravels);
    router.get('/travels/:id',travelController.displayTravel);
    router.get('/testimonials',testimonialController.displayTestimonials);
    router.post('/testimonials',testimonialController.addTestimonials);
    return router;
}
