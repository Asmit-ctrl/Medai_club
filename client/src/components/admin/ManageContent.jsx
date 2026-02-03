import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Save, RefreshCw, FileText, Image, Type, List, Home, Mail, Layout, ArrowLeft } from 'lucide-react';
import { getContents, updateContent, createContent } from '../../services/dataService';
import Loading from '../common/Loading';
import Alert from '../common/Alert';

const ManageContent = () => {
  const navigate = useNavigate();
  const [contents, setContents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [activeSection, setActiveSection] = useState('hero');
  const [editedContent, setEditedContent] = useState({});

  // Default content structure
  const defaultSections = {
    hero: {
      title: 'Welcome to Med AI Club',
      subtitle: 'Bridging Medicine and Artificial Intelligence',
      description: 'Join us in exploring the intersection of healthcare and cutting-edge AI technology.',
      buttonText: 'Join Us',
      buttonLink: '/join',
      backgroundImage: '/images/hero-bg.jpg'
    },
    about: {
      title: 'About Us',
      mission: 'Our mission is to educate, innovate, and collaborate at the intersection of medicine and AI.',
      vision: 'To be the leading student organization bridging healthcare and artificial intelligence.',
      history: 'Founded in 2023, Med AI Club brings together students passionate about the future of healthcare technology.'
    },
    features: {
      title: 'What We Offer',
      items: [
        { icon: 'BookOpen', title: 'Educational Workshops', description: 'Learn about AI applications in healthcare' },
        { icon: 'Users', title: 'Networking', description: 'Connect with like-minded students and professionals' },
        { icon: 'Code', title: 'Projects', description: 'Work on real-world medical AI projects' },
        { icon: 'Calendar', title: 'Events', description: 'Attend hackathons, seminars, and conferences' }
      ]
    },
    contact: {
      title: 'Get in Touch',
      subtitle: 'Have questions? We\'d love to hear from you.',
      email: 'contact@medaiclub.com',
      address: 'University Campus, Building A',
      socialLinks: {
        twitter: 'https://twitter.com/medaiclub',
        linkedin: 'https://linkedin.com/company/medaiclub',
        github: 'https://github.com/medaiclub'
      }
    },
    footer: {
      copyright: '© 2024 Med AI Club. All rights reserved.',
      tagline: 'Advancing Healthcare Through AI',
      quickLinks: ['About', 'Events', 'Projects', 'Contact']
    }
  };

  useEffect(() => {
    fetchContents();
  }, []);

  const fetchContents = async () => {
    try {
      setLoading(true);
      const response = await getContents();
      const contentMap = {};
      
      if (response.data && response.data.length > 0) {
        response.data.forEach(item => {
          contentMap[item.section] = item.content;
        });
      }
      
      const mergedContent = {};
      Object.keys(defaultSections).forEach(section => {
        mergedContent[section] = contentMap[section] || defaultSections[section];
      });
      
      setContents(response.data || []);
      setEditedContent(mergedContent);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to fetch content');
      setEditedContent(defaultSections);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (section, field, value) => {
    setEditedContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [field]: value
      }
    }));
  };

  const handleNestedChange = (section, parentField, field, value) => {
    setEditedContent(prev => ({
      ...prev,
      [section]: {
        ...prev[section],
        [parentField]: {
          ...prev[section][parentField],
          [field]: value
        }
      }
    }));
  };

  const handleArrayItemChange = (section, field, index, subField, value) => {
    setEditedContent(prev => {
      const newArray = [...(prev[section][field] || [])];
      if (subField) {
        newArray[index] = { ...newArray[index], [subField]: value };
      } else {
        newArray[index] = value;
      }
      return {
        ...prev,
        [section]: {
          ...prev[section],
          [field]: newArray
        }
      };
    });
  };

  const handleSaveSection = async (section) => {
    try {
      setSaving(true);
      setError(null);
      setSuccess(null);

      const existingContent = contents.find(c => c.section === section);
      
      const contentData = {
        section,
        content: editedContent[section],
        type: 'page',
        isActive: true
      };

      if (existingContent) {
        await updateContent(existingContent._id, contentData);
      } else {
        await createContent(contentData);
      }

      setSuccess(`${section.charAt(0).toUpperCase() + section.slice(1)} content saved successfully!`);
      await fetchContents();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to save content');
    } finally {
      setSaving(false);
    }
  };

  const handleResetSection = (section) => {
    setEditedContent(prev => ({
      ...prev,
      [section]: defaultSections[section]
    }));
    setSuccess(`${section.charAt(0).toUpperCase() + section.slice(1)} content reset to default`);
  };

  const sections = [
    { id: 'hero', label: 'Hero Section', icon: Home },
    { id: 'about', label: 'About Section', icon: FileText },
    { id: 'features', label: 'Features', icon: List },
    { id: 'contact', label: 'Contact Info', icon: Mail },
    { id: 'footer', label: 'Footer', icon: Layout }
  ];

  if (loading) return <Loading fullScreen />;

  return (
    <div className="min-h-screen pt-20 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex items-center gap-4 mb-8">
          <Link 
            to="/admin" 
            className="p-2.5 bg-white dark:bg-gray-800 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-700"
          >
            <ArrowLeft className="h-5 w-5 text-gray-600 dark:text-gray-400" />
          </Link>
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl flex items-center justify-center">
              <FileText className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage Content</h1>
              <p className="text-gray-600 dark:text-gray-400">Update website content and text</p>
            </div>
          </div>
        </div>

        {error && <Alert type="error" message={error} onClose={() => setError(null)} />}
        {success && <Alert type="success" message={success} onClose={() => setSuccess(null)} />}

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar */}
          <div className="lg:w-72 flex-shrink-0">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 border border-gray-100 dark:border-gray-700 sticky top-24">
              <h3 className="font-semibold text-gray-900 dark:text-white mb-4 px-2">Content Sections</h3>
              <nav className="space-y-1">
                {sections.map(section => (
                  <button
                    key={section.id}
                    onClick={() => setActiveSection(section.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-left transition-all ${
                      activeSection === section.id
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/25'
                        : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                    }`}
                  >
                    <section.icon className="w-5 h-5" />
                    <span className="font-medium">{section.label}</span>
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm border border-gray-100 dark:border-gray-700 overflow-hidden">
              {/* Hero Section */}
              {activeSection === 'hero' && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                      <Home className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Hero Section</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                      <input
                        type="text"
                        value={editedContent.hero?.title || ''}
                        onChange={(e) => handleInputChange('hero', 'title', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subtitle</label>
                      <input
                        type="text"
                        value={editedContent.hero?.subtitle || ''}
                        onChange={(e) => handleInputChange('hero', 'subtitle', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Description</label>
                      <textarea
                        rows={3}
                        value={editedContent.hero?.description || ''}
                        onChange={(e) => handleInputChange('hero', 'description', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Button Text</label>
                        <input
                          type="text"
                          value={editedContent.hero?.buttonText || ''}
                          onChange={(e) => handleInputChange('hero', 'buttonText', e.target.value)}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Button Link</label>
                        <input
                          type="text"
                          value={editedContent.hero?.buttonLink || ''}
                          onChange={(e) => handleInputChange('hero', 'buttonLink', e.target.value)}
                          className="input-field"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                        <div className="flex items-center gap-2">
                          <Image className="w-4 h-4" />
                          Background Image URL
                        </div>
                      </label>
                      <input
                        type="text"
                        value={editedContent.hero?.backgroundImage || ''}
                        onChange={(e) => handleInputChange('hero', 'backgroundImage', e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* About Section */}
              {activeSection === 'about' && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                      <FileText className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">About Section</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                      <input
                        type="text"
                        value={editedContent.about?.title || ''}
                        onChange={(e) => handleInputChange('about', 'title', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Mission</label>
                      <textarea
                        rows={3}
                        value={editedContent.about?.mission || ''}
                        onChange={(e) => handleInputChange('about', 'mission', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Vision</label>
                      <textarea
                        rows={3}
                        value={editedContent.about?.vision || ''}
                        onChange={(e) => handleInputChange('about', 'vision', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">History</label>
                      <textarea
                        rows={3}
                        value={editedContent.about?.history || ''}
                        onChange={(e) => handleInputChange('about', 'history', e.target.value)}
                        className="input-field"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Features Section */}
              {activeSection === 'features' && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                      <List className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Features Section</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Section Title</label>
                      <input
                        type="text"
                        value={editedContent.features?.title || ''}
                        onChange={(e) => handleInputChange('features', 'title', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Feature Items</label>
                      <div className="space-y-4">
                        {(editedContent.features?.items || []).map((item, index) => (
                          <div key={index} className="p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl border border-gray-100 dark:border-gray-600">
                            <div className="grid md:grid-cols-3 gap-4">
                              <div>
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Icon Name</label>
                                <input
                                  type="text"
                                  value={item.icon || ''}
                                  onChange={(e) => handleArrayItemChange('features', 'items', index, 'icon', e.target.value)}
                                  className="input-field"
                                  placeholder="e.g., BookOpen"
                                />
                              </div>
                              <div className="md:col-span-2">
                                <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Title</label>
                                <input
                                  type="text"
                                  value={item.title || ''}
                                  onChange={(e) => handleArrayItemChange('features', 'items', index, 'title', e.target.value)}
                                  className="input-field"
                                />
                              </div>
                            </div>
                            <div className="mt-3">
                              <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Description</label>
                              <input
                                type="text"
                                value={item.description || ''}
                                onChange={(e) => handleArrayItemChange('features', 'items', index, 'description', e.target.value)}
                                className="input-field"
                              />
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Contact Section */}
              {activeSection === 'contact' && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                      <Mail className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Contact Information</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Title</label>
                      <input
                        type="text"
                        value={editedContent.contact?.title || ''}
                        onChange={(e) => handleInputChange('contact', 'title', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Subtitle</label>
                      <input
                        type="text"
                        value={editedContent.contact?.subtitle || ''}
                        onChange={(e) => handleInputChange('contact', 'subtitle', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Email</label>
                        <input
                          type="email"
                          value={editedContent.contact?.email || ''}
                          onChange={(e) => handleInputChange('contact', 'email', e.target.value)}
                          className="input-field"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Address</label>
                        <input
                          type="text"
                          value={editedContent.contact?.address || ''}
                          onChange={(e) => handleInputChange('contact', 'address', e.target.value)}
                          className="input-field"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Social Links</label>
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">Twitter</label>
                          <input
                            type="url"
                            value={editedContent.contact?.socialLinks?.twitter || ''}
                            onChange={(e) => handleNestedChange('contact', 'socialLinks', 'twitter', e.target.value)}
                            className="input-field"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">LinkedIn</label>
                          <input
                            type="url"
                            value={editedContent.contact?.socialLinks?.linkedin || ''}
                            onChange={(e) => handleNestedChange('contact', 'socialLinks', 'linkedin', e.target.value)}
                            className="input-field"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-gray-500 dark:text-gray-400 mb-1">GitHub</label>
                          <input
                            type="url"
                            value={editedContent.contact?.socialLinks?.github || ''}
                            onChange={(e) => handleNestedChange('contact', 'socialLinks', 'github', e.target.value)}
                            className="input-field"
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Footer Section */}
              {activeSection === 'footer' && (
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-6 pb-6 border-b border-gray-100 dark:border-gray-700">
                    <div className="w-10 h-10 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center">
                      <Layout className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                    </div>
                    <h2 className="text-xl font-semibold text-gray-900 dark:text-white">Footer Section</h2>
                  </div>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Copyright Text</label>
                      <input
                        type="text"
                        value={editedContent.footer?.copyright || ''}
                        onChange={(e) => handleInputChange('footer', 'copyright', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tagline</label>
                      <input
                        type="text"
                        value={editedContent.footer?.tagline || ''}
                        onChange={(e) => handleInputChange('footer', 'tagline', e.target.value)}
                        className="input-field"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Quick Links (comma-separated)</label>
                      <input
                        type="text"
                        value={(editedContent.footer?.quickLinks || []).join(', ')}
                        onChange={(e) => handleInputChange('footer', 'quickLinks', e.target.value.split(',').map(s => s.trim()))}
                        className="input-field"
                        placeholder="About, Events, Projects, Contact"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* Action Buttons */}
              <div className="p-6 bg-gray-50 dark:bg-gray-700/30 border-t border-gray-100 dark:border-gray-700 flex flex-col sm:flex-row justify-between gap-4">
                <button
                  onClick={() => handleResetSection(activeSection)}
                  className="flex items-center justify-center gap-2 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-xl transition-colors"
                >
                  <RefreshCw className="w-5 h-5" />
                  Reset to Default
                </button>
                <button
                  onClick={() => handleSaveSection(activeSection)}
                  disabled={saving}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-cyan-600 hover:from-blue-700 hover:to-cyan-700 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/25 transition-all disabled:opacity-50"
                >
                  {saving ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="w-5 h-5" />
                      Save Changes
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ManageContent;
