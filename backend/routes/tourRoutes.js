const express = require('express');
const Tour = require('../models/Tour');
const { adminAuth } = require('../middleware/adminAuth');
const router = express.Router();

router.get('/', async (req, res) => {
  res.json(await Tour.find());
});

router.get('/:id', async (req, res) => {
  res.json(await Tour.findById(req.params.id));
});

router.post('/', adminAuth, async (req, res) => {
  res.json(await Tour.create(req.body));
});

router.put('/:id', adminAuth, async (req, res) => {
  res.json(await Tour.findByIdAndUpdate(req.params.id, req.body, { new: true }));
});

router.delete('/:id', adminAuth, async (req, res) => {
  await Tour.findByIdAndDelete(req.params.id);
  res.json({ message: 'Đã xoá' });
});

module.exports = router;
