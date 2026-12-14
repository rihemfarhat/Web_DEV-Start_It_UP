const Event = require('../models/Event');

exports.getAllEvents = async (req, res) => {
  try {
    const events = await Event.find().sort({ date: 1 });
    res.status(200).json(events);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createEvent = async (req, res) => {
  const { title, date, location, description, image } = req.body;

  try {
    const newEvent = new Event({
      title,
      date,
      location,
      description,
      image,
    });

    await newEvent.save();
    res.status(201).json(newEvent); 
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
