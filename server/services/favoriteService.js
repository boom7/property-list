import { Favorite } from "../models/Favorite.js";
import mongoose from "mongoose";

/**
 * Get all favorite property IDs for a user
 * @param {string} userId
 */
export async function getUserFavorites(userId) {
  const favorites = await Favorite.find({ userId });
  return favorites.map(f => f.propertyId);
}

/**
 * Toggle favorite for a user
 * @param {string} userId
 * @param {number} propertyId
 */
export async function toggleUserFavorite(userId, propertyId) {
  try {
    const existing = await Favorite.findOne({ userId, propertyId });

    if (existing) {
      await Favorite.deleteOne({ userId, propertyId });
    } else {
      await Favorite.create({ userId, propertyId });
    }

    return getUserFavorites(userId);
  } catch (err) {
    console.error("toggleUserFavorite error:", err);
    throw err;
  }
}