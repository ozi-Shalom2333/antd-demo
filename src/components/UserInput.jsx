import React, { useState } from 'react';


const UserInput = ({ onAddPost }) => {
  const [userName, setUserName] = useState('');
  const [quote, setQuote] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = () => {
    if (!userName.trim() || !quote.trim()) {
      setError('Please fill in both fields');
      return;
    }
    setError('');

    const initials = userName
      .split(' ')
      .map(word => (word[0] ? word[0].toUpperCase() : ''))
      .join('');
    const newPost = {
      id: Date.now(),
      name: userName,
      quote: quote,
      initials: initials,
      date: new Date().toLocaleDateString(),
    };

    onAddPost(newPost);
    setUserName('');
    setQuote('');
  };

  return (
    <section className="form-container">
      <div className="inputs">
        <input
          type="text"
          value={userName}
          onChange={(e) => setUserName(e.target.value)}
          placeholder="Enter your name"
          className="input-field"
        />
        <textarea
          placeholder="Enter your quote"
          value={quote}
          onChange={(e) => setQuote(e.target.value)}
          className="input-field textarea"
        ></textarea>
      </div>
      {error && <p className="error">{error}</p>}
      <button className="submit-btn" onClick={handleSubmit}>
        Submit
      </button>
    </section>
  );
};

export default UserInput;