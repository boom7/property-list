// scripts/seedProperties.js
import mongoose from "mongoose";
import { Property } from "../models/Property.js";

const properties = [
  { title: "Cozy Apartment", location: "Downtown", price: 1200, image: "https://images.pexels.com/photos/186077/pexels-photo-186077.jpeg" },
  { title: "Modern Loft", location: "City Center", price: 1800, image: "https://images.pexels.com/photos/1396132/pexels-photo-1396132.jpeg" },
  { title: "Suburban House", location: "Greenfield", price: 2200, image: "https://images.pexels.com/photos/259588/pexels-photo-259588.jpeg" },
];

async function seed() {
  await mongoose.connect("mongodb://localhost:27017/realestate");
  await Property.deleteMany({});
  await Property.insertMany(properties);
  console.log("Seeded properties!");
  mongoose.disconnect();
}

seed();
