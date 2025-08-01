const mongoose = require('mongoose');

const FieldSchema = new mongoose.Schema({
  label: String,
  type: String,
});

const FormSchema = new mongoose.Schema({
  name: String,
  backgroundColor: String,
  fields: [FieldSchema],
});

module.exports = mongoose.model('Form', FormSchema);
