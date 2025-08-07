const express = require('express');
const TransferRequest = require('../models/TransferRequest');
const auth = require('../middleware/auth');

const router = express.Router();

// Create a transfer request
router.post('/', auth, async (req, res) => {
  try {
    const { desiredSchool, desiredCity, desiredDistrict } = req.body;
    const request = new TransferRequest({
      user: req.user.id,
      desiredSchool,
      desiredCity,
      desiredDistrict
    });
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all transfer requests (public, hide personal info)
router.get('/', async (req, res) => {
  try {
    const requests = await TransferRequest.find({ status: 'open' })
      .populate('user', 'name city district school')
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Get my transfer requests
router.get('/mine', auth, async (req, res) => {
  try {
    const requests = await TransferRequest.find({ user: req.user.id })
      .sort({ createdAt: -1 });
    res.json(requests);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Close (accept) a transfer request by owner
router.post('/:id/close', auth, async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to close this request' });
    }
    if (request.status !== 'open') {
      return res.status(400).json({ message: 'Request is already closed/accepted' });
    }
    request.status = 'closed'; // Set status to 'closed' instead of 'accepted'
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Accept a transfer request
router.post('/:id/accept', auth, async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);
    if (!request || request.status !== 'open') return res.status(404).json({ message: 'Request not found or already accepted' });
    request.status = 'accepted';
    request.acceptedBy = req.user.id;
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


// Edit/update a transfer request (only by owner)
router.put('/:id', auth, async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    if (request.user.toString() !== req.user.id) {
      return res.status(403).json({ message: 'Not authorized to edit this request' });
    }
    if (request.status !== 'open') {
      return res.status(400).json({ message: 'Cannot edit a closed/accepted request' });
    }
    // Only allow updating certain fields
    const { desiredSchool, desiredCity, desiredDistrict } = req.body;
    if (desiredSchool !== undefined) request.desiredSchool = desiredSchool;
    if (desiredCity !== undefined) request.desiredCity = desiredCity;
    if (desiredDistrict !== undefined) request.desiredDistrict = desiredDistrict;
    await request.save();
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get a single transfer request by ID
router.get('/:id', async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id).populate('user', 'name email school city district');
    if (!request) return res.status(404).json({ message: 'Request not found' });
    res.json(request);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});

// Get contact info for a transfer request poster
router.get('/:id/contact', async (req, res) => {
  try {
    const request = await TransferRequest.findById(req.params.id);
    if (!request) return res.status(404).json({ message: 'Request not found' });
    const user = await require('../models/User').findById(request.user);
    if (!user) return res.status(404).json({ message: 'User not found' });
    res.json({ email: user.email || '', phone: user.phone || '' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;
