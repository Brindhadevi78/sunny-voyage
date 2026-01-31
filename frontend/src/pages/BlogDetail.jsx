import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api, { API_BASE_URL } from '../utils/api';

const BlogDetail = () => {
  const { id } = useParams();
  const [blog, setBlog] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const response = await api.get(`/blogs/${id}`);
        setBlog(response.data);
      } catch (error) {
        console.error('Error fetching blog:', error);
        setError('Blog not found or server error');
        setBlog(null);
      } finally {
        setLoading(false);
      }
    };

    fetchBlog();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading blog...</p>
        </div>
      </div>
    );
  }

  if (!blog) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Blog not found</h1>
          <p className="text-gray-600">{error || "The blog you're looking for doesn't exist."}</p>
        </div>
      </div>
    );
  }

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  const getImageUrl = (imagePath) => {
    if (!imagePath) return 'https://picsum.photos/800/400?random=1';
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE_URL}${imagePath}`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        <img 
          src={getImageUrl(blog.image)} 
          alt={blog.title}
          className="w-full h-64 object-cover rounded-lg mb-6"
          onError={(e) => {
            e.target.src = 'https://picsum.photos/800/400?random=1';
          }}
        />
        
        <div className="bg-white rounded-lg shadow-lg border border-blue-200 p-8">
          <div className="mb-6">
            <div className="flex items-center mb-4">
              {blog.category && (
                <span className="bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-medium mr-4">
                  {blog.category}
                </span>
              )}
              {blog.location && (
                <div className="flex items-center text-gray-600">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                  {blog.location}
                </div>
              )}
            </div>
            <h1 className="text-4xl font-bold mb-4 text-gray-900">{blog.title}</h1>
            <div className="flex items-center text-gray-600 mb-6">
              <span>By {blog.author?.name || 'Anonymous'}</span>
              <span className="mx-2">•</span>
              <span>{formatDate(blog.createdAt)}</span>
              {blog.readTime && (
                <>
                  <span className="mx-2">•</span>
                  <span>{blog.readTime} min read</span>
                </>
              )}
            </div>
          </div>
          
          <div className="prose max-w-none text-gray-700 leading-relaxed">
            {blog.content.split('\n').map((paragraph, index) => {
              if (paragraph.trim() === '') return null;
              
              // Check if it's a heading (simple heuristic)
              if (paragraph.length < 50 && !paragraph.includes('.') && paragraph.trim() !== '') {
                return <h3 key={index} className="text-xl font-semibold mt-6 mb-3 text-gray-900">{paragraph}</h3>;
              }
              
              return <p key={index} className="mb-4">{paragraph}</p>;
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetail;