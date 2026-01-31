import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import BlogCard from '../components/BlogCard';
import api from '../utils/api';

const Home = () => {
  const [dbBlogs, setDbBlogs] = useState([]);

  const staticBlogs = [];

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        const response = await api.get('/blogs');
        const data = response.data;
        setDbBlogs(Array.isArray(data) ? data : (data?.blogs || []));
      } catch (error) {
        console.error('Error fetching blogs:', error);
      }
    };
    fetchBlogs();
  }, []);

  const allBlogs = [...staticBlogs, ...dbBlogs];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50">
      {/* Hero Section */}
      <div 
        className="relative bg-cover bg-center text-white py-48"
        style={{
          backgroundImage: 'url("https://wallpapers.com/images/hd/world-map-aesthetic-ksbnbro6lzsn1638.jpg")'
        }}
      >
        <div className="container mx-auto px-4 text-center">
          <div className="flex items-center justify-center mb-6">
            <span className="text-6xl mr-4">☀️</span>
            <h1 className="text-6xl font-bold">Sunny Voyage</h1>
          </div>
          <p className="text-xl mb-8">Share your journeys under the same sun</p>
          <Link 
            to="/blogs" 
            className="bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100"
          >
            Read Travel Stories
          </Link>
        </div>
      </div>

      {/* Featured Blogs */}
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-black mb-4">Popular Travel Blogs</h2>
          <p className="text-black text-lg max-w-2xl mx-auto">Discover amazing travel stories from our community of passionate explorers</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {allBlogs.length > 0 ? (
            allBlogs.slice(0, 6).map(blog => (
              <BlogCard key={blog._id} blog={blog} />
            ))
          ) : (
            <p className="text-center text-gray-600 col-span-full">
              No blogs available.
            </p>
          )}
        </div>
      </div>

      {/* About Section */}
      <div className="bg-gradient-to-br from-yellow-100 to-blue-100 py-24">
        <div className="container mx-auto px-4 text-center max-w-6xl">
          <h2 className="text-5xl font-bold mb-12 text-gray-800">About Our Platform</h2>
          <div className="grid md:grid-cols-3 gap-12">
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-blue-200">
              <div className="text-6xl mb-6">🌍</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">What is this?</h3>
              <p className="text-gray-700 text-lg leading-relaxed">A community-driven travel blogging platform where passionate travelers share their adventures and discoveries from around the world.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-yellow-200">
              <div className="text-6xl mb-6">✨</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Why it exists?</h3>
              <p className="text-gray-700 text-lg leading-relaxed">To connect travelers, inspire wanderlust, and help people discover new destinations through authentic stories and experiences.</p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-xl border border-blue-200">
              <div className="text-6xl mb-6">🚀</div>
              <h3 className="text-2xl font-bold mb-4 text-gray-800">Who can use it?</h3>
              <p className="text-gray-700 text-lg leading-relaxed">Anyone with a passion for travel - seasoned explorers, weekend adventurers, or dreamers with stories to share.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;