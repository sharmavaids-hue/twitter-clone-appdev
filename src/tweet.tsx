import React, { useState } from 'react';

// Define the props based on what is inside data.ts
interface TweetProps {
  username: string;
  content: string;
  likes: number;
  timestamp: string;
}

const Tweet: React.FC<TweetProps> = ({ username, content, likes, timestamp }) => {
  // Requirement: Use 'useState' for two variables
  const [isLiked, setIsLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(likes);

  // Requirement: Create an event handler for when the user clicks 'like'
  const handleLike = () => {
    if (isLiked) {
      setIsLiked(false);
      setLikeCount(likeCount - 1); // Decrease if unliking
    } else {
      setIsLiked(true);
      setLikeCount(likeCount + 1); // Increase if liking
    }
  };

  return (
    // Requirement: Use the 'tweet' class
    <div className="tweet" style={styles.tweetContainer}>
      <div style={styles.header}>
        <h3 style={styles.username}>@{username}</h3>
        <span style={styles.timestamp}>{timestamp}</span>
      </div>
      
      <p style={styles.content}>{content}</p>
      
      <button onClick={handleLike} style={styles.likeButton}>
        {/* Requirement: Display appropriate heart based on state */}
        {isLiked ? "❤️" : "🤍"} {likeCount}
      </button>
    </div>
  );
};

// Adding some basic inline styles to make it look clean without needing an external CSS file
const styles = {
  tweetContainer: {
    border: '1px solid #e1e8ed',
    borderRadius: '12px',
    padding: '15px',
    marginBottom: '15px',
    fontFamily: 'sans-serif',
    backgroundColor: '#fff',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    marginBottom: '8px',
  },
  username: {
    margin: 0,
    color: '#1da1f2',
  },
  timestamp: {
    color: '#657786',
    fontSize: '0.9em',
  },
  content: {
    margin: '0 0 12px 0',
    fontSize: '1em',
    lineHeight: '1.4',
  },
  likeButton: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    fontSize: '1em',
    color: '#657786',
    display: 'flex',
    alignItems: 'center',
    gap: '5px',
  }
};

export default Tweet;