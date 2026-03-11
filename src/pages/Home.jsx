import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Card from 'react-bootstrap/Card';
import Button from 'react-bootstrap/Button';
import Alert from 'react-bootstrap/Alert';
import Spinner from 'react-bootstrap/Spinner';

export default function Home() {
  const [posts, setPosts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Fetch categories
  useEffect(() => {
    fetch('/api/categories')
      .then(res => res.json())
      .then(data => setCategories(data))
      .catch(err => setError('Failed to load categories'));
  }, []);

  // Fetch posts
  useEffect(() => {
    setLoading(true);
    const url = selectedCategory 
      ? `/api/posts?category=${encodeURIComponent(selectedCategory)}`
      : '/api/posts';
    
    fetch(url)
      .then(res => res.json())
      .then(data => {
        setPosts(data);
        setLoading(false);
      })
      .catch(err => {
        setError('Failed to load posts');
        setLoading(false);
      });
  }, [selectedCategory]);

  if (loading && posts.length === 0) {
    return <div className="text-center py-5"><Spinner animation="border" /></div>;
  }

  return (
    <>
      <div className="mb-4">
        <h1 className="mb-3">Technology Insights</h1>
        <p className="lead text-muted">Explore articles on frontend, backend, design, and more.</p>
        
        {/* Category Filter */}
        {categories.length > 0 && (
          <div className="d-flex flex-wrap gap-2 mt-4">
            <Button
              variant={selectedCategory === '' ? 'primary' : 'outline-primary'}
              onClick={() => setSelectedCategory('')}
            >
              All Posts
            </Button>
            {categories.map((cat, idx) => (
              <Button
                key={idx}
                variant={selectedCategory === cat ? 'primary' : 'outline-primary'}
                onClick={() => setSelectedCategory(cat)}
              >
                {cat}
              </Button>
            ))}
          </div>
        )}
      </div>

      {error && <Alert variant="danger">{error}</Alert>}

      <div className="row g-4">
        {posts.map(post => (
          <div key={post.id} className="col-12 col-md-6 col-lg-4">
            <Card className="h-100 shadow-sm hover-shadow">
              <Card.Body className="d-flex flex-column">
                <div className="mb-2">
                  <span className="badge bg-primary">{post.category}</span>
                </div>
                <Card.Title className="h5">{post.title}</Card.Title>
                <Card.Text className="text-muted flex-grow-1">
                  {post.excerpt}
                </Card.Text>
                <div className="mt-3">
                  <small className="text-muted d-block mb-2">
                    By {post.author} · {new Date(post.publishedAt).toLocaleDateString()}
                  </small>
                  <Link to={`/post/${post.id}`}>
                    <Button variant="outline-primary" className="w-100">
                      Read More
                    </Button>
                  </Link>
                </div>
              </Card.Body>
            </Card>
          </div>
        ))}
      </div>

      {!loading && posts.length === 0 && (
        <div className="text-center py-5">
          <p className="text-muted">No posts found.</p>
        </div>
      )}
    </>
  );
}