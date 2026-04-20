import { useState, useEffect } from "react";
import "./Posts.css";
import FormPosts from "./formPost.jsx";
import useFetch from "../../hooks/useFetch.js";
import { getPosts } from "../../services/api.js";

function Posts() {
  const { data: posts = [], loading, error } = useFetch(getPosts);

  const [localPosts, setLocalPosts] = useState(() => {
    const saved = localStorage.getItem("posts");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("posts", JSON.stringify(localPosts));
  }, [localPosts]);

  const handleAddPost = (newPost) => {
    setLocalPosts((prev) => [newPost, ...prev]);
  };

  if (loading) return <div>Loading...</div>;

  if (error) return <div>Error: {error?.message}</div>;

  const allPosts = [...localPosts, ...posts];

  return (
    <div className="posts">
      <h1>Posts</h1>

      <FormPosts onAddPost={handleAddPost} />

      <ul>
        {allPosts.slice(0, 10).map((post) => (
          <li key={post.id}>
            <h2>{post.title}</h2>
            <p>{post.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default Posts;
