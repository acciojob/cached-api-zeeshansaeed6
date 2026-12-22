import React, { useState, useEffect, useMemo } from "react";
import './../styles/App.css';

const API_URL = "https://jsonplaceholder.typicode.com/posts";

const App = () => {
  const [url] = useState(API_URL);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  const request = useMemo(() => fetch(url).then((res) => res.json()), [url]);

  useEffect(() => {
    setLoading(true);
    request
      .then(setPosts)
      .catch((error) => console.error(error))
      .finally(() => setLoading(false));
  }, [request]);

  return (
    <div>
      {/* Do not remove the main div */}
      {loading ? (
        <p>Loading...</p>
      ) : (
        <ul>
          {posts.map((post) => (
            <li key={post.id}>
              <h4>{post.title}</h4>
              <p>{post.body}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default App;
