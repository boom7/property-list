// controllers/propertyController.js
import * as service from "../services/propertyService.js";

export async function getProperties(req, res) {
  try {
    const properties = await service.getAllProperties();
    res.json(properties);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch properties" });
  }
}
