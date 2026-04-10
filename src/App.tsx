import React from 'react';
import Tweet from './tweet';
import { tweetsData } from './data';

function App() {
  return (
    <div className="app" style={styles.appWrapper}>
      <h1 style={styles.title}>Twitter Clone</h1>
      
      <div className="feed">
        {/* Iterate over the mock backend data and render a Tweet for each item */}
        {tweetsData.map((tweet) => (
          <Tweet 
            key={tweet.id} // React requires a unique key for items in a list
            username={tweet.username}
            content={tweet.content}
            likes={tweet.likes}
            timestamp={tweet.timestamp}
          />
        ))}
      </div>
    </div>
  );
}

const styles = {
  appWrapper: {
    maxWidth: '600px',
    margin: '0 auto',
    padding: '20px',
    fontFamily: 'sans-serif',
  },
  title: {
    borderBottom: '1px solid #e1e8ed',
    paddingBottom: '10px',
    marginBottom: '20px',
  }
};

export default App;