const express = require("express");
const { getAllEvents } = require("../controllers/eventController");
const { createEvent } = require("../controllers/eventController");


const router = express.Router();

router.get("/", getAllEvents);
router.post('/', createEvent); 

module.exports = router;
