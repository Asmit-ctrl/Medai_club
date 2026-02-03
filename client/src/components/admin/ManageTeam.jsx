import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plus, Edit, Trash2, Search, Filter, Users } from 'lucide-react';
import { teamService } from '../../services/dataService';
import Loading from '../common/Loading';
import Modal from '../common/Modal';
import Alert from '../common/Alert';
import { getInitials } from '../../utils/helpers';

const ManageTeam = () => {
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [deleteModal, setDeleteModal] = useState({ open: false, member: null });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      // Admin panel should see ALL team members (active and inactive)
      const response = await teamService.getAll({ active: 'false' });
      const grouped = response.data.grouped || {};
      const allMembers = [
        ...(grouped.faculty || []),
        ...(grouped.core || []),
        ...(grouped.member || [])
      ];
      setMembers(allMembers);
    } catch (error) {
      console.error('Error fetching team:', error);
      setError('Failed to fetch team members');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteModal.member) return;
    
    try {
      await teamService.delete(deleteModal.member._id);
      setMembers(prev => prev.filter(m => m._id !== deleteModal.member._id));
      setSuccess('Team member deleted successfully');
      setDeleteModal({ open: false, member: null });
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete team member');
    }
  };

  const getCategoryBadge = (category) => {
    const styles = {
      faculty: 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-400',
      core: 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400',
      member: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
    };
    return styles[category] || styles.member;
  };

  const filteredMembers = members.filter(member => {
    const matchesSearch = member.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         member.role.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || member.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  if (loading) return <Loading fullScreen />;

  return (
    <div className="min-h-screen pt-20 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-r from-green-600 to-emerald-600 rounded-xl flex items-center justify-center">
              <Users className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Manage Team</h1>
              <p className="text-gray-600 dark:text-gray-400">Add, edit, or remove team members</p>
            </div>
          </div>
          <Link 
            to="/admin/team/new" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-primary-600 to-cyan-600 hover:from-primary-700 hover:to-cyan-700 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
          >
            <Plus className="h-5 w-5" />
            Add Member
          </Link>
        </div>

        {/* Alerts */}
        {error && <Alert type="error" message={error} onClose={() => setError('')} />}
        {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

        {/* Filters */}
        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-4 mb-6 border border-gray-100 dark:border-gray-700">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search team members..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="input-field pl-12"
              />
            </div>
            <div className="flex items-center gap-2">
              <Filter className="h-5 w-5 text-gray-400" />
              <select
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
                className="input-field"
              >
                <option value="all">All Categories</option>
                <option value="faculty">Faculty</option>
                <option value="core">Core Team</option>
                <option value="member">Members</option>
              </select>
            </div>
          </div>
        </div>

        {/* Team Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredMembers.map(member => (
            <div 
              key={member._id} 
              className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl transition-all duration-300 group"
            >
              <div className="aspect-square bg-gray-100 dark:bg-gray-700 relative overflow-hidden">
                {member.image ? (
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-primary-400 to-cyan-600">
                    <span className="text-5xl font-bold text-white">
                      {getInitials(member.name)}
                    </span>
                  </div>
                )}
                {!member.isActive && (
                  <div className="absolute top-3 right-3">
                    <span className="px-3 py-1 bg-red-500 text-white text-xs font-medium rounded-full">
                      Inactive
                    </span>
                  </div>
                )}
                <div className="absolute top-3 left-3">
                  <span className={`px-3 py-1 text-xs font-medium rounded-full capitalize ${getCategoryBadge(member.category)}`}>
                    {member.category}
                  </span>
                </div>
              </div>
              <div className="p-5">
                <h3 className="font-bold text-gray-900 dark:text-white text-lg">{member.name}</h3>
                <p className="text-primary-600 dark:text-primary-400 font-medium">{member.role}</p>
                {member.department && (
                  <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">{member.department}</p>
                )}
                
                <div className="flex justify-end gap-2 mt-4 pt-4 border-t border-gray-100 dark:border-gray-700">
                  <Link
                    to={`/admin/team/${member._id}`}
                    className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 hover:bg-primary-50 dark:hover:bg-primary-900/20 rounded-xl transition-colors"
                    title="Edit"
                  >
                    <Edit className="h-5 w-5" />
                  </Link>
                  <button
                    onClick={() => setDeleteModal({ open: true, member })}
                    className="p-2.5 text-gray-600 dark:text-gray-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-xl transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredMembers.length === 0 && (
          <div className="text-center py-16 bg-white dark:bg-gray-800 rounded-2xl border border-gray-100 dark:border-gray-700">
            <Users className="w-16 h-16 text-gray-300 dark:text-gray-600 mx-auto mb-4" />
            <p className="text-gray-500 dark:text-gray-400 text-lg">No team members found</p>
          </div>
        )}

        {/* Delete Modal */}
        <Modal
          isOpen={deleteModal.open}
          onClose={() => setDeleteModal({ open: false, member: null })}
          title="Delete Team Member"
        >
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-red-100 dark:bg-red-900/30 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <Trash2 className="w-8 h-8 text-red-600 dark:text-red-400" />
            </div>
            <p className="text-gray-600 dark:text-gray-400">
              Are you sure you want to delete <strong className="text-gray-900 dark:text-white">{deleteModal.member?.name}</strong>? This action cannot be undone.
            </p>
          </div>
          <div className="flex justify-end gap-4">
            <button
              onClick={() => setDeleteModal({ open: false, member: null })}
              className="px-6 py-3 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-xl font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
            >
              Cancel
            </button>
            <button
              onClick={handleDelete}
              className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white rounded-xl font-medium transition-colors"
            >
              Delete Member
            </button>
          </div>
        </Modal>
      </div>
    </div>
  );
};

export default ManageTeam;
