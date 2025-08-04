import React, { useState, useEffect } from "react";
import PostBox from "./PostBox/PostBox.js";
import Post from "./Posts/Posts.js";
import "./feed.css";

const Feed = () => {
  const [posts, setPosts] = useState([]);

  const fetchPosts = () => {
    fetch("https://linkedln-backend-ep3u.onrender.com/get-all-posts")
      .then((res) => res.json())
      .then((data) => {
        setPosts(data);
      });
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="feed">
      <div className="feed__header">
        <PostBox onPostSuccess={fetchPosts} />
      </div>
      <div className="post-container">
        {posts.length > 0 && posts.map((p) => (
          <Post key={p._id} p={p} />
        ))}
      </div>
    </div>
  );
};

export default Feed;
