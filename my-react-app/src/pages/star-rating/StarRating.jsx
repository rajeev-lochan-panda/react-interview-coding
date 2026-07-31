import React, { useState } from "react";

function StarRating() {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);

  return (
    <div>
      <h2>Star Rating</h2>

      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          style={{
            fontSize: "40px",
            cursor: "pointer",
            color: star <= (hover || rating) ? "gold" : "gray",
          }}
          onClick={() => setRating(star)}
          onMouseEnter={() => setHover(star)}
          onMouseLeave={() => setHover(0)}
        >
          ★
        </span>
      ))}

      <h3>Rating: {rating}</h3>
    </div>
  );
}

export default StarRating;