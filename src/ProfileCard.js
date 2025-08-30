// src/ProfileCard.js
import React from "react";

// Profile component with destructuring and default props
const ProfileCard = ({ name, age, city }) => {
  return (
    <div style={styles.card}>
      <h2>{name}</h2>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
};

// Default props (if no values are passed)
ProfileCard.defaultProps = {
  name: "Anonymous",
  age: "Unknown",
  city: "Not specified",
};

// Inline styling
const styles = {
  card: {
    border: "2px solid #ccc",
    borderRadius: "12px",
    padding: "20px",
    margin: "20px",
    width: "250px",
    textAlign: "center",
    backgroundColor: "#f9f9f9",
    boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
  },
};

export default ProfileCard;
