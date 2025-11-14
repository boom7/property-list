const API_PREFIX = import.meta.env.VITE_API_URL || "/api";

export async function fetchProperties() {
  const res = await fetch(`${API_PREFIX}/properties`);
  if (!res.ok) throw new Error("Failed to fetch properties");
  return res.json();
}

export async function fetchFavorites(userId) {
  const res = await fetch(`${API_PREFIX}/favorites/${userId}`);
  if (!res.ok) throw new Error("Failed to fetch favorites");
  return res.json();
}

export async function toggleFavorite(userId, propertyId) {
  const res = await fetch(`${API_PREFIX}/favorites/${userId}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ propertyId }),
  });
  if (!res.ok) throw new Error("Failed to toggle favorite");
  return res.json();
}
