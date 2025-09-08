import React, { useState, useEffect } from 'react';

function LikeButtons() {
  const [likes, setLikes] = useState(0);
  const [hasLiked, setHasLiked] = useState(false);

  // Step 1: Check on first render if user already liked (using localStorage)
  useEffect(() => {
    const userLiked = localStorage.getItem("hasLiked");
    if (userLiked === "true") {
      setHasLiked(true);
      setLikes(1); // Assume 1 like per user
    }
  }, []);

  // Step 2: Handle Like button click
  const handleLike = () => {
    if (!hasLiked) {
      setLikes(likes + 1);
      setHasLiked(true);
      localStorage.setItem("hasLiked", "true");
    }
  };

  return (
    <div>
      <h2> Likes: {likes}</h2>
      <button onClick={handleLike} disabled={hasLiked}>
        {hasLiked ? "Liked" : "Like"}
      </button>
    </div>
  );
}

export default LikeButtons;