const Hazard = require('../models/Hazard');

// @desc    Create hazard
// @route   POST /api/hazards
// @access  Private/Admin
const createHazard = async (req, res) => {
  try {
    const { title, description, type, severity, location, address, town, radius, startDate, endDate } = req.body;

    const hazard = await Hazard.create({
      title,
      description,
      type,
      severity,
      location: {
        type: 'Point',
        coordinates: location.split(',').map(coord => parseFloat(coord.trim())),
        address,
        town,
      },
      radius,
      startDate,
      endDate,
      createdBy: req.user.id,
    });

    res.status(201).json(hazard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get hazards by location/town
// @route   GET /api/hazards
// @access  Public
const getHazards = async (req, res) => {
  try {
    const { town, latitude, longitude, radius = 5000 } = req.query;

    let query = { status: { $ne: 'resolved' } };

    if (town) {
      query['location.town'] = town;
    }

    if (latitude && longitude) {
      query.location = {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [parseFloat(longitude), parseFloat(latitude)],
          },
          $maxDistance: parseInt(radius),
        },
      };
    }

    const hazards = await Hazard.find(query)
      .populate('createdBy', 'name')
      .sort({ createdAt: -1 });

    res.json(hazards);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single hazard
// @route   GET /api/hazards/:id
// @access  Public
const getHazard = async (req, res) => {
  try {
    const hazard = await Hazard.findById(req.params.id)
      .populate('createdBy', 'name');

    if (!hazard) {
      return res.status(404).json({ message: 'Hazard not found' });
    }

    res.json(hazard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update hazard
// @route   PUT /api/hazards/:id
// @access  Private/Admin
const updateHazard = async (req, res) => {
  try {
    const updates = req.body;

    const hazard = await Hazard.findByIdAndUpdate(
      req.params.id,
      updates,
      { new: true, runValidators: true }
    );

    if (!hazard) {
      return res.status(404).json({ message: 'Hazard not found' });
    }

    res.json(hazard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete hazard
// @route   DELETE /api/hazards/:id
// @access  Private/Admin
const deleteHazard = async (req, res) => {
  try {
    const hazard = await Hazard.findByIdAndDelete(req.params.id);

    if (!hazard) {
      return res.status(404).json({ message: 'Hazard not found' });
    }

    res.json({ message: 'Hazard deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add news to hazard
// @route   POST /api/hazards/:id/news
// @access  Private/Admin
const addHazardNews = async (req, res) => {
  try {
    const { title, content, source, url } = req.body;

    const hazard = await Hazard.findById(req.params.id);
    if (!hazard) {
      return res.status(404).json({ message: 'Hazard not found' });
    }

    hazard.news.push({
      title,
      content,
      source,
      url,
      publishedAt: new Date(),
    });

    await hazard.save();

    res.json(hazard);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  createHazard,
  getHazards,
  getHazard,
  updateHazard,
  deleteHazard,
  addHazardNews,
};