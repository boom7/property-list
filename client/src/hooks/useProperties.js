import { useState, useEffect, useCallback } from "react";
import { fetchProperties, fetchFavorites, toggleFavorite } from "../api";

export const useProperties = (userId) => {
  const [properties, setProperties] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const loadProperties = async () => {
      setLoading(true);
      try {
        const data = await fetchProperties();
        setProperties(data.map(p => ({ ...p, id: p._id })));
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadProperties();
  }, []);

  useEffect(() => {
    if (!userId) return setFavorites([]);
    const loadFavorites = async () => {
      setLoading(true);
      try {
        const data = await fetchFavorites(userId);
        setFavorites(data.favorites || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    loadFavorites();
  }, [userId]);

  const handleToggleFavorite = useCallback(
    (propertyId) => {
      if (!userId) return alert("Select a user first!");
      setFavorites(prev =>
        prev.includes(propertyId)
          ? prev.filter(id => id !== propertyId)
          : [...prev, propertyId]
      );
      toggleFavorite(userId, propertyId).catch(console.error);
    },
    [userId]
  );

  return { properties, favorites, loading, handleToggleFavorite };
};
