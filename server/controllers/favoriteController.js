import * as service from "../services/favoriteService.js";

export async function getFavorites(req, res) {
  try {
    const { userId } = req.params;
    const favorites = await service.getUserFavorites(userId);
    res.json({ favorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch favorites" });
  }
}

export async function toggleFavorite(req, res) {
  try {
    const { userId } = req.params;
    const { propertyId } = req.body;

    if (!userId || !propertyId) {
      return res.status(400).json({ error: "userId and propertyId are required" });
    }

    const updatedFavorites = await service.toggleUserFavorite(userId, propertyId);

    res.json({ favorites: updatedFavorites });
  } catch (err) {
    res.status(500).json({ error: "Failed to toggle favorite" });
  }
}
