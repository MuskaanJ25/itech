import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetch(`/api/posts/${id}`)
      .then(res => {
        if (!res.ok) throw new Error('Post not found');
        return res.json();
      })
      .then(data => {
        setPost(data);
        setLoading(false);
      })
      .catch(err => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <div className="text-center py-5"><Spinner animation="border" /></div>;
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>;
  }

  return (
    <>
      <Link to="/" className="text-decoration-none">
        &larr; Back to all posts
      </Link>

      <div className="my-4">
        <span className="badge bg-primary mb-2">{post.category}</span>
        <h1 className="display-5 fw-bold mb-3">{post.title}</h1>
        <p className="text-muted">
          By <strong>{post.author}</strong> · Published {new Date(post.publishedAt).toLocaleDateString()}
        </p>
      </div>

      <div className="blog-content">
        <p className="lead fs-5 mb-4 text-muted">{post.excerpt}</p>
        <div className="blog-body" style={{ lineHeight: '1.8', fontSize: '1.1rem' }}>
          {post.content.split('\n\n').map((paragraph, idx) => (
            <p key={idx} className="mb-3">{paragraph}</p>
          ))}
        </div>
      </div>

      <div className="mt-5 pt-4 border-top">
        <Link to="/">
          <Button variant="primary">&larr; Back to all posts</Button>
        </Link>
      </div>
    </>
  );
}