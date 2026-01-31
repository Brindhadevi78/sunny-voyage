import React, { useState, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { useNotification } from '../context/NotificationContext';
import api from '../utils/api';

const CreatePost = () => {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [image, setImage] = useState(null);
  const [imageUrl, setImageUrl] = useState('');
  const [imagePreview, setImagePreview] = useState(null);
  const [imageType, setImageType] = useState('file'); // 'file' or 'url'
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { user, token } = useContext(AuthContext);
  const { addNotification } = useNotification();
  const navigate = useNavigate();

  if (!user) {
    return (
      <div className="min-h-screen bg-gray-50 py-8 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Login Required</h1>
          <p className="text-gray-600 mb-4">You need to login to create a blog post.</p>
          <button 
            onClick={() => navigate('/login')}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(file);
      setImageUrl('');
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleImageUrlChange = (e) => {
    const url = e.target.value;
    setImageUrl(url);
    setImage(null);
    setImagePreview(url);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    if (!title.trim() || !content.trim()) {
      setError('Title and content are required');
      setLoading(false);
      return;
    }

    // Validate image size if present
    if (image && image.size > 5 * 1024 * 1024) {
      setError('Image size must be less than 5MB');
      setLoading(false);
      return;
    }

    try {
      const formData = new FormData();
      formData.append('title', title.trim());
      formData.append('content', content.trim());
      
      if (imageType === 'file' && image) {
        formData.append('image', image);
        console.log('Uploading image file:', { name: image.name, size: image.size, type: image.type });
      } else if (imageType === 'url' && imageUrl.trim()) {
        formData.append('imageUrl', imageUrl.trim());
        console.log('Using image URL:', imageUrl.trim());
      }

      console.log('Submitting blog...');

      const response = await api.post('/blogs', formData, {
        headers: {
          'Authorization': `Bearer ${token}`,
        },
        timeout: 30000,
      });

      console.log('Blog created successfully:', response.data._id);
      addNotification('🎉 Blog post created successfully!', 'success');
      navigate('/');
    } catch (err) {
      console.error('Create blog error:', err);
      
      let errorMessage = 'Failed to create blog. Please try again.';
      
      if (err.response?.data?.message) {
        errorMessage = err.response.data.message;
      } else if (err.message) {
        if (err.message.includes('timeout')) {
          errorMessage = 'Upload timeout. Please try with a smaller image or check your connection.';
        } else if (err.message.includes('Network Error') || err.message.includes('ERR_NETWORK')) {
          errorMessage = 'Cannot connect to server. Please check your internet connection.';
        } else {
          errorMessage = err.message;
        }
      }
      
      setError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-yellow-50 to-blue-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Create New Blog Post</h1>
          <p className="text-gray-600 text-lg">Share your travel adventures with the world</p>
        </div>
        
        <div className="bg-white p-8 rounded-xl shadow-lg border border-yellow-200">
          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-lg mb-6">
              {error}
            </div>
          )}
          
          <form onSubmit={handleSubmit} className="space-y-8">
            {/* Title Section */}
            <div className="bg-blue-50 p-6 rounded-lg border border-blue-200">
              <label className="block text-gray-800 mb-3 font-bold text-lg">
                Blog Title *
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full p-4 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-lg"
                placeholder="Enter an engaging title for your blog..."
                required
              />
            </div>
            
            {/* Content Section */}
            <div className="bg-yellow-50 p-6 rounded-lg border border-yellow-200">
              <label className="block text-gray-800 mb-3 font-bold text-lg">
                Blog Content *
              </label>
              <textarea
                value={content}
                onChange={(e) => setContent(e.target.value)}
                className="w-full p-4 border border-yellow-300 rounded-lg h-64 focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-vertical text-lg leading-relaxed"
                placeholder="Tell your story... Where did you go? What did you see? What made it special?"
                required
              />
              <div className="flex justify-end mt-2">
                <span className="text-sm text-gray-500">{content.length} characters</span>
              </div>
            </div>
            
            {/* Image Section */}
            <div className="bg-green-50 p-6 rounded-lg border border-green-200">
              <label className="block text-gray-800 mb-3 font-bold text-lg">
                Featured Image
              </label>
              
              {/* Image type selector */}
              <div className="flex gap-6 mb-6">
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    value="file"
                    checked={imageType === 'file'}
                    onChange={(e) => setImageType(e.target.value)}
                    className="mr-3 w-4 h-4 text-blue-600"
                  />
                  <span className="text-lg font-medium">Upload File</span>
                </label>
                <label className="flex items-center cursor-pointer">
                  <input
                    type="radio"
                    value="url"
                    checked={imageType === 'url'}
                    onChange={(e) => setImageType(e.target.value)}
                    className="mr-3 w-4 h-4 text-blue-600"
                  />
                  <span className="text-lg font-medium">Image URL</span>
                </label>
              </div>
              
              {imageType === 'file' ? (
                <>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="w-full p-4 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                  <p className="text-sm text-gray-600 mt-2">Maximum file size: 5MB. Supported formats: JPG, PNG, GIF, WebP</p>
                </>
              ) : (
                <>
                  <input
                    type="url"
                    value={imageUrl}
                    onChange={handleImageUrlChange}
                    placeholder="https://example.com/your-photo.jpg"
                    className="w-full p-4 border border-green-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent text-lg"
                  />
                  <p className="text-sm text-gray-600 mt-2">Enter a direct link to an image from the internet</p>
                </>
              )}
              
              {imagePreview && (
                <div className="mt-6">
                  <p className="text-lg font-medium text-gray-700 mb-3">Image Preview:</p>
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full max-w-2xl h-64 object-cover rounded-lg border-2 border-gray-300 shadow-md"
                    onError={() => setImagePreview(null)}
                  />
                  {image && (
                    <div className="mt-2 p-3 bg-blue-50 rounded border border-blue-200">
                      <p className="text-sm text-blue-800">
                        File: {image.name} ({(image.size / 1024 / 1024).toFixed(2)} MB)
                      </p>
                    </div>
                  )}
                  {imageUrl && (
                    <div className="mt-2 p-3 bg-green-50 rounded border border-green-200">
                      <p className="text-sm text-green-800 break-all">
                        URL: {imageUrl}
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
            
            {/* Submit Section */}
            <div className="text-center">
              <button
                type="submit"
                disabled={loading}
                className="bg-blue-600 text-white px-8 py-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed font-bold text-lg shadow-lg hover:shadow-xl transition-all duration-200"
              >
                {loading ? (
                  <>
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2 inline-block"></div>
                    Creating Blog...
                  </>
                ) : (
                  'Publish Blog'
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;