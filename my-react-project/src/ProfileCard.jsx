import {useState} from "react";
import "./ProfileCard.css";

export default function ProfileCard({ name, age, bio, image }) {
 const [likes, setLikes] = useState(0);
 
  return (
    <div style={{
      border: "2px solid #ccc",
      color: "white",
      borderRadius: "10px",
      padding: "15px",
      margin: "10px auto",
      maxWidth: "250px",
      backgroundColor: "green",
      textAlign: "center"
    }}>
      {/* Profile Image */}
      <img 
        src={image} 
        alt={name} 
        style={{ width: "150px", borderRadius: "50%", marginBottom: "10px" }} 
      />

      {/* Name, Age, Bio */}
      <h2>{name}</h2>
      <p><strong>Age:</strong> {age}</p>
      <p>{bio}</p>

      {/* LIKE BUTTON */}

      <button 
        onClick={() => setLikes(likes + 1)}
        style={{
          padding: "8px 12px",
          marginTop: "10px",
          border: "none",
          borderRadius: "5px",
          backgroundColor: "#007bff",
          color: "white",
          cursor: "pointer"
        }}
      >
        Like ❤️ ({likes})
      </button>
    </div>
  );
}

