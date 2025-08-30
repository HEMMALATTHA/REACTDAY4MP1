// src/App.js
import React from "react";
import ProfileCard from "./ProfileCard";

function App() {
  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Profile Cards</h1>
      
      {/* Passing props */}
      <ProfileCard name="John Doe" age={25} city="New York" />
      <ProfileCard name="Emma Watson" age={30} city="London" />
      
      {/* Without props (will use default props) */}
      <ProfileCard />
    </div>
  );
}

export default App;
