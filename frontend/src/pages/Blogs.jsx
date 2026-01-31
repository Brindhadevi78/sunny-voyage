import React, { useState, useEffect } from 'react';
import BlogCard from '../components/BlogCard';
import api from '../utils/api';

const Blogs = () => {
  const [dbBlogs, setDbBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const staticBlogs = [];

  useEffect(() => {
    fetchBlogs();
  }, []);

  const fetchBlogs = async () => {
    try {
      const response = await api.get('/blogs');
      const data = response.data;
      setDbBlogs(Array.isArray(data) ? data : (data?.blogs || []));
    } catch (err) {
      console.error('Error fetching blogs:', err);
      setError('Failed to load blogs. Is the backend running on port 4000?');
    } finally {
      setLoading(false);
    }
  };

  const allBlogs = [...staticBlogs, ...dbBlogs];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blogs...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 py-8">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold text-center mb-8">Travel Stories</h1>
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6 max-w-2xl mx-auto">
            {error}
          </div>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allBlogs.length > 0 ? (
            allBlogs.map(blog => (
              <BlogCard key={blog._id} blog={blog} />
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full">
              No blogs available.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Blogs;