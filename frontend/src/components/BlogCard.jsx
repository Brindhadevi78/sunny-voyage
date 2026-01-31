import React from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../utils/api";

const BlogCard = ({ blog }) => {
  const getImageUrl = (imagePath) => {
    if (!imagePath) {
      // Static fallback images based on blog ID
      const fallbackImages = {
        'static-1': 'https://picsum.photos/400/300?random=1', // Mt Everest
        'static-2': 'https://picsum.photos/400/300?random=2', // Tokyo
        'static-3': 'https://picsum.photos/400/300?random=3', // Temple
        'static-4': 'https://picsum.photos/400/300?random=4'  // Desert
      };
      return fallbackImages[blog._id] || 'https://picsum.photos/400/300?random=5';
    }
    if (imagePath.startsWith('http')) return imagePath;
    return `${API_BASE_URL}${imagePath}`;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition">
      <img
        src={getImageUrl(blog.image)}
        alt={blog.title}
        className="w-full h-48 object-cover"
        onError={(e) => {
          const fallbackImages = {
            'static-1': 'https://picsum.photos/400/300?random=1',
            'static-2': 'https://picsum.photos/400/300?random=2',
            'static-3': 'https://picsum.photos/400/300?random=3',
            'static-4': 'https://picsum.photos/400/300?random=4'
          };
          e.target.src = fallbackImages[blog._id] || 'https://picsum.photos/400/300?random=5';
        }}
      />
      <div className="p-5">
        <h2 className="text-xl font-bold mb-2">{blog.title}</h2>
        <p className="text-gray-600 mb-3">
          {blog.content ? blog.content.substring(0, 100) + '...' : 'No content available'}
        </p>
        <p className="text-sm text-gray-400 mb-3">By: {blog.author?.name || 'Anonymous'}</p>
        <div className="flex justify-between items-center">
          <span className="text-sm text-gray-500">
            {new Date(blog.createdAt).toLocaleDateString()}
          </span>
          <Link
            to={`/blog/${blog._id}`}
            className="text-blue-600 hover:underline font-medium"
          >
            Read More
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BlogCard;