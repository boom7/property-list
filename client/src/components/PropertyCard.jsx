import React from "react";

function PropertyCard({ property, isFavorite, onToggleFavorite }) {
  return (
    <div style={{ border: "1px solid #ccc", padding: "1rem", marginBottom: "1rem" }}>
      <img
        src={property.image}
        alt={property.title}
        style={{ width: "100%", height: "200px", objectFit: "cover" }}
      />
      <h3>{property.title}</h3>
      <p>{property.location}</p>
      <p>${property.price}</p>
      <button
        onClick={() => onToggleFavorite(property.id)}
        style={{
          backgroundColor: isFavorite ? "red" : "gray",
          color: "white",
          border: "none",
          padding: "6px 12px",
          borderRadius: "4px",
          cursor: "pointer",
          transition: "all 0.2s",
        }}
      >
        {isFavorite ? "♥ Favorited" : "♡ Favorite"}
      </button>
    </div>
  );
}

export default React.memo(PropertyCard);
