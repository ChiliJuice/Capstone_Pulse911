// @desc    Get emergency contact numbers
// @route   GET /api/emergencies
// @access  Public
const getEmergencyContacts = async (req, res) => {
  try {
    const emergencyContacts = [
      {
        id: 1,
        name: 'Police Emergency',
        number: '911',
        description: 'For immediate police assistance',
        icon: 'local_police',
      },
      {
        id: 2,
        name: 'Fire Department',
        number: '911',
        description: 'For fire emergencies and rescue',
        icon: 'fire_truck',
      },
      {
        id: 3,
        name: 'Medical Emergency',
        number: '911',
        description: 'For medical emergencies and ambulance',
        icon: 'medical_services',
      },
      {
        id: 4,
        name: 'Disaster Response',
        number: '1-800-RED-CROSS',
        description: 'American Red Cross disaster relief',
        icon: 'volunteer_activism',
      },
      {
        id: 5,
        name: 'Coast Guard',
        number: '911',
        description: 'For maritime emergencies',
        icon: 'sailing',
      },
      {
        id: 6,
        name: 'Poison Control',
        number: '1-800-222-1222',
        description: 'For poison emergencies',
        icon: 'science',
      },
      {
        id: 7,
        name: 'National Suicide Prevention Lifeline',
        number: '988',
        description: 'Mental health crisis support',
        icon: 'psychology',
      },
      {
        id: 8,
        name: 'Domestic Violence Hotline',
        number: '1-800-799-7233',
        description: 'Support for domestic violence victims',
        icon: 'support',
      },
    ];

    res.status(200).json({
      success: true,
      data: emergencyContacts,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Server error',
      error: error.message,
    });
  }
};

module.exports = {
  getEmergencyContacts,
};