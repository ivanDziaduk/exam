import { Schema, model } from "mongoose";

const Menu = new Schema({
  section: {
    type: String,
    required: true,
    trim: true,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },
  description: {
    type: String,
    required: true,
    trim: true,
  },
  image: {
    type: String,
    required: true,
  }
}, {
  timestamps: true 
});

export default model('Menu', Menu);