import React, { useState } from 'react';

interface TweetProps {
  username: string;
  content: string;
  likes: number;
  timestamp: string;
}

const Tweet: React.FC<TweetProps> = ({ username, content, likes, timestamp }) => {
  // Using exactly ONE state variable
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = () => {
    // Simply toggle the boolean between true and false
    setIsLiked(!isLiked);
  };

  // Calculate the displayed likes dynamically
  // If isLiked is true, add 1 to the base likes. Otherwise, show the base likes.
  const displayLikes = isLiked ? likes + 1 : likes;

  return (
    <div className="tweet" style={styles.tweetContainer}>
      <div style={styles.header}>
        <h3 style={styles.username}>@{username}</h3>
        <span style={styles.timestamp}>{timestamp}</span>
      </div>
      
      <p style={styles.content}>{content}</p>
      
      <button onClick={handleLike} style={styles.likeButton}>
        {isLiked ? "❤️" : "🤍"} {displayLikes}
      </button>
    </div>
  );
};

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