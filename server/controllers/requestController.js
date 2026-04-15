const Request = require('../models/Request');

// @desc    Submit a project request
// @route   POST /api/requests
const submitRequest = async (req, res) => {
  const { projectTitle, requirements, budget, deadline } = req.body;

  try {
    if (!projectTitle || !requirements || !budget || !deadline) {
      return res.status(400).json({ message: 'Please fill all required fields' });
    }

    const request = await Request.create({
      userId: req.user._id,
      projectTitle,
      requirements,
      budget,
      deadline,
    });

    res.status(201).json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all requests (admin)
// @route   GET /api/requests
const getAllRequests = async (req, res) => {
  try {
    const requests = await Request.find()
      .populate('userId', 'name email')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get user's own requests
// @route   GET /api/requests/my
const getUserRequests = async (req, res) => {
  try {
    const requests = await Request.find({ userId: req.user._id }).sort({ createdAt: -1 });
    res.json(requests);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update request status (admin)
// @route   PUT /api/requests/:id
const updateRequestStatus = async (req, res) => {
  try {
    const request = await Request.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    ).populate('userId', 'name email');
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { submitRequest, getAllRequests, getUserRequests, updateRequestStatus };
