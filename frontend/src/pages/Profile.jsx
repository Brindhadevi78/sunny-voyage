import React, { useState, useContext, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { useNotification } from '../context/NotificationContext';
import CartoonAvatar from '../components/CartoonAvatar';
import api from '../utils/api';

const Profile = () => {
  const { user, token, logout } = useContext(AuthContext);
  const { addNotification } = useNotification();
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [userBlogs, setUserBlogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: user?.name || 'User',
    email: user?.email || 'user@example.com',
    bio: 'Passionate traveler sharing amazing adventures and hidden gems from around the world.',
    location: 'Global Nomad',
    website: 'https://travelexplorer.com'
  });

  if (!user) {
    navigate('/login');
    return null;
  }

  useEffect(() => {
    const fetchUserBlogs = async () => {
      try {
        const response = await api.get('/blogs');
        const allBlogs = response.data;
        const myBlogs = allBlogs.filter(blog => blog.author._id === user.id);
        setUserBlogs(myBlogs);
      } catch (error) {
        console.error('Error fetching user blogs:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchUserBlogs();
  }, [user.id]);

  const handleSave = () => {
    setIsEditing(false);
    addNotification('Profile updated successfully!', 'success');
  };

  const handleDeleteBlog = async (blogId) => {
    if (window.confirm('Are you sure you want to delete this blog?')) {
      try {
        await api.delete(`/blogs/${blogId}`);
        setUserBlogs(userBlogs.filter(blog => blog._id !== blogId));
        addNotification('Blog deleted successfully!', 'success');
      } catch (error) {
        addNotification('Failed to delete blog', 'error');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-yellow-50 py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="bg-white rounded-lg shadow-md overflow-hidden border border-yellow-200">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-yellow-500 h-32"></div>
          
          {/* Profile Info */}
          <div className="relative px-6 pb-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-end -mt-16 mb-6">
              <div className="border-4 border-white rounded-full shadow-lg">
                <CartoonAvatar name={profile.name} size={128} />
              </div>
              <div className="mt-4 sm:mt-0 sm:ml-6 flex-1">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h1 className="text-3xl font-bold text-gray-900">{profile.name}</h1>
                    <p className="text-gray-600 text-lg">{profile.location}</p>
                    <div className="flex items-center mt-2">
                      <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                        {userBlogs.length} {userBlogs.length === 1 ? 'Blog' : 'Blogs'}
                      </span>
                      <span className="ml-3 text-gray-500 text-sm">
                        Joined {new Date(user.createdAt || Date.now()).toLocaleDateString()}
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-3 mt-4 sm:mt-0">
                    <button
                      onClick={() => setIsEditing(!isEditing)}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      {isEditing ? 'Cancel' : 'Edit Profile'}
                    </button>
                    <button
                      onClick={() => navigate('/create')}
                      className="bg-yellow-500 text-white px-4 py-2 rounded-lg hover:bg-yellow-600 transition-colors"
                    >
                      Create Blog
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Profile Details */}
            <div className="grid md:grid-cols-3 gap-8">
              <div className="md:col-span-1">
                <h2 className="text-xl font-semibold mb-4 text-gray-800">Profile Information</h2>
                {isEditing ? (
                  <div className="space-y-4">
                    <div>
                      <label className="block text-gray-700 mb-1 font-medium">Name</label>
                      <input
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile({...profile, name: e.target.value})}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1 font-medium">Email</label>
                      <input
                        type="email"
                        value={profile.email}
                        onChange={(e) => setProfile({...profile, email: e.target.value})}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1 font-medium">Location</label>
                      <input
                        type="text"
                        value={profile.location}
                        onChange={(e) => setProfile({...profile, location: e.target.value})}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1 font-medium">Website</label>
                      <input
                        type="url"
                        value={profile.website}
                        onChange={(e) => setProfile({...profile, website: e.target.value})}
                        className="w-full p-3 border border-blue-300 rounded-lg focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <div>
                      <label className="block text-gray-700 mb-1 font-medium">Bio</label>
                      <textarea
                        value={profile.bio}
                        onChange={(e) => setProfile({...profile, bio: e.target.value})}
                        className="w-full p-3 border border-blue-300 rounded-lg h-24 focus:ring-2 focus:ring-blue-500"
                      />
                    </div>
                    <button
                      onClick={handleSave}
                      className="w-full bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors"
                    >
                      Save Changes
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <span className="font-medium text-gray-700">Email:</span>
                      <p className="text-gray-600">{profile.email}</p>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <span className="font-medium text-gray-700">Website:</span>
                      <a href={profile.website} className="text-blue-600 hover:underline block">
                        {profile.website}
                      </a>
                    </div>
                    <div className="bg-gray-50 p-4 rounded-lg">
                      <span className="font-medium text-gray-700">Bio:</span>
                      <p className="text-gray-600 mt-1">{profile.bio}</p>
                    </div>
                  </div>
                )}
              </div>

              {/* User Blogs */}
              <div className="md:col-span-2">
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-xl font-semibold text-gray-800">My Blog Posts</h2>
                  <span className="text-gray-500">{userBlogs.length} posts</span>
                </div>
                
                {loading ? (
                  <div className="text-center py-8">
                    <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-2 text-gray-600">Loading your blogs...</p>
                  </div>
                ) : userBlogs.length > 0 ? (
                  <div className="space-y-4">
                    {userBlogs.map(blog => (
                      <div key={blog._id} className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow">
                        <div className="flex justify-between items-start">
                          <div className="flex-1">
                            <h3 className="font-semibold text-gray-900 text-lg mb-2">{blog.title}</h3>
                            <p className="text-gray-600 mb-3 line-clamp-2">
                              {blog.content.substring(0, 150)}...
                            </p>
                            <div className="flex items-center text-sm text-gray-500 space-x-4">
                              <span>{new Date(blog.createdAt).toLocaleDateString()}</span>
                              <span className="px-2 py-1 bg-green-100 text-green-800 rounded-full">
                                Published
                              </span>
                            </div>
                          </div>
                          <div className="flex gap-2 ml-4">
                            <button
                              onClick={() => navigate(`/blog/${blog._id}`)}
                              className="text-blue-600 hover:text-blue-800 px-3 py-1 rounded border border-blue-300 hover:bg-blue-50 transition-colors"
                            >
                              View
                            </button>
                            <button
                              onClick={() => handleDeleteBlog(blog._id)}
                              className="text-red-600 hover:text-red-800 px-3 py-1 rounded border border-red-300 hover:bg-red-50 transition-colors"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <div className="text-6xl mb-4">📝</div>
                    <h3 className="text-lg font-medium text-gray-900 mb-2">No blog posts yet</h3>
                    <p className="text-gray-600 mb-4">Start sharing your travel experiences with the world!</p>
                    <button
                      onClick={() => navigate('/create')}
                      className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      Create Your First Blog
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Actions */}
            <div className="mt-8 pt-6 border-t border-gray-200">
              <button
                onClick={logout}
                className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;