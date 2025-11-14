import { useState, useCallback } from "react";
import UserSelector from "./components/UserSelector";
import PropertyCard from "./components/PropertyCard";
import Layout from "./components/Layout";
import { useProperties } from "./hooks/useProperties";
import "./App.css";

export default function App() {
  const [userId, setUserId] = useState("");
  const { properties, favorites, loading, handleToggleFavorite } =
    useProperties(userId);

  // Memoize toggle to avoid prop reference change
  const onToggleFavorite = useCallback(
    (id) => handleToggleFavorite(id),
    [handleToggleFavorite]
  );

  return (
    <Layout>
      <div className="user-selector-wrapper">
        <UserSelector onUserSelect={setUserId} />
      </div>

      {loading && <p className="message">Loading...</p>}
      {!loading && properties.length === 0 && <p className="message">No properties found.</p>}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "1rem",
          justifyContent: "flex-start",
        }}
      >
        {!loading &&
          properties.map((property) => (
            <div
              key={property.id}
              style={{
                flex: "1 1 300px",
                minWidth: "250px",
              }}
            >
              <PropertyCard
                property={property}
                isFavorite={favorites.includes(property.id)}
                onToggleFavorite={onToggleFavorite}
              />
            </div>
          ))}
      </div>
    </Layout>
  );
}
