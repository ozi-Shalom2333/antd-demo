const PostCard = ({ posts, onDeletePost }) => {
  return (
    <section className="posts-container">
      {posts.length ? (
        posts.map(post => (
          <article key={post.id} className="postcard">
            <div className="postcard-header">
              <span className="initials">{post.initials}</span>
              <h2 className="postcard-name">{post.name}</h2>
            </div>
            <blockquote className="postcard-quote">{post.quote}</blockquote>
            <cite className="postcard-date">{post.date}</cite>
            <button
              className="delete-btn"
              onClick={() => onDeletePost(post.id)}
            >
              Delete
            </button>
          </article>
        ))
      ) : (
        <p className="no-posts">No quotes yet</p>
      )}
    </section>
  );
};

export default PostCard;