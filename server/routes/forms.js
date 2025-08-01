const express = require('express');
const router = express.Router();
const Form = require('../models/Form');

// Save form
router.post('/', async (req, res) => {
  try {
    const newForm = new Form(req.body);
    await newForm.save();
    res.status(201).json({ message: 'Form saved' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Get all forms
router.get('/', async (req, res) => {
  const forms = await Form.find();
  res.json(forms);
});

// Get single form by ID
router.get('/:id', async (req, res) => {
  const form = await Form.findById(req.params.id);
  res.json(form);
});

module.exports = router;
