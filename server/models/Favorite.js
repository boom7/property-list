import mongoose from "mongoose";

const favoriteSchema = new mongoose.Schema({
  userId: { type: String, required: true },
  propertyId: { type: String, required: true },
});

favoriteSchema.index({ userId: 1, propertyId: 1 }, { unique: true }); // prevent duplicates

export const Favorite = mongoose.model("Favorite", favoriteSchema);
