const express = require('express');
const router = express.Router();
const {
  submitRequest,
  getAllRequests,
  getUserRequests,
  updateRequestStatus,
} = require('../controllers/requestController');
const { protect } = require('../middleware/auth');
const { adminOnly } = require('../middleware/adminOnly');

router.post('/', protect, submitRequest);
router.get('/', protect, adminOnly, getAllRequests);
router.get('/my', protect, getUserRequests);
router.put('/:id', protect, adminOnly, updateRequestStatus);

module.exports = router;
