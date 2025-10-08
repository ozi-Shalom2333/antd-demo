import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import PostCard from './components/PostCard';
import UserInput from './components/UserInput';


const App = () => {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem('posts') || '[]');
    setPosts(saved);
  }, []);

  const handleAddPost = (post) => {
    const updatedPosts = [post, ...posts].sort((a, b) => b.id - a.id);
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  const handleDeletePost = (id) => {
    const updatedPosts = posts.filter(post => post.id !== id).sort((a, b) => b.id - a.id);
    setPosts(updatedPosts);
    localStorage.setItem('posts', JSON.stringify(updatedPosts));
  };

  return (
    <div className="app-container">
      <Header />
      <UserInput onAddPost={handleAddPost} />
      <PostCard posts={posts} onDeletePost={handleDeletePost} />
    </div>
  );
};

export default App;