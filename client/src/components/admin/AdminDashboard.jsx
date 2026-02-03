import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, 
  Calendar, 
  FolderKanban, 
  Mail, 
  UserPlus,
  Eye,
  Plus,
  ArrowRight,
  Clock,
  TrendingUp,
  LayoutDashboard
} from 'lucide-react';
import { contentService } from '../../services/dataService';
import Loading from '../common/Loading';
import { formatDate } from '../../utils/helpers';

const AdminDashboard = () => {
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSummary();
  }, []);

  const fetchSummary = async () => {
    try {
      const response = await contentService.getDashboard();
      setSummary(response.data.data);
    } catch (error) {
      console.error('Error fetching dashboard summary:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading fullScreen />;

  const stats = [
    {
      title: 'Total Users',
      value: summary?.counts?.users || 0,
      icon: Users,
      gradient: 'from-blue-500 to-cyan-500',
      bgLight: 'bg-blue-50 dark:bg-blue-900/20',
      link: '/admin/users'
    },
    {
      title: 'Team Members',
      value: summary?.counts?.teamMembers || 0,
      icon: Users,
      gradient: 'from-green-500 to-emerald-500',
      bgLight: 'bg-green-50 dark:bg-green-900/20',
      link: '/admin/team'
    },
    {
      title: 'Events',
      value: summary?.counts?.events || 0,
      icon: Calendar,
      gradient: 'from-purple-500 to-pink-500',
      bgLight: 'bg-purple-50 dark:bg-purple-900/20',
      link: '/admin/events'
    },
    {
      title: 'Projects',
      value: summary?.counts?.projects || 0,
      icon: FolderKanban,
      gradient: 'from-orange-500 to-amber-500',
      bgLight: 'bg-orange-50 dark:bg-orange-900/20',
      link: '/admin/projects'
    },
    {
      title: 'Join Requests',
      value: summary?.counts?.joinRequests || 0,
      icon: UserPlus,
      gradient: 'from-pink-500 to-rose-500',
      bgLight: 'bg-pink-50 dark:bg-pink-900/20',
      link: '/admin/join-requests'
    },
    {
      title: 'Messages',
      value: summary?.counts?.contacts || 0,
      icon: Mail,
      gradient: 'from-indigo-500 to-violet-500',
      bgLight: 'bg-indigo-50 dark:bg-indigo-900/20',
      link: '/admin/contacts'
    }
  ];

  const quickActions = [
    { label: 'Add Team Member', icon: Users, link: '/admin/team/new', color: 'from-blue-600 to-cyan-600' },
    { label: 'Create Event', icon: Calendar, link: '/admin/events/new', color: 'from-purple-600 to-pink-600' },
    { label: 'Add Project', icon: FolderKanban, link: '/admin/projects/new', color: 'from-orange-600 to-amber-600' },
    { label: 'Manage Content', icon: Eye, link: '/admin/content', color: 'from-green-600 to-emerald-600' }
  ];

  return (
    <div className="min-h-screen pt-20 bg-gray-100 dark:bg-gray-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-12 h-12 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-xl flex items-center justify-center">
              <LayoutDashboard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Admin Dashboard</h1>
              <p className="text-gray-600 dark:text-gray-400">Welcome back! Here&apos;s an overview of your website.</p>
            </div>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Link
                key={index}
                to={stat.link}
                className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-xl transition-all duration-300 group border border-gray-100 dark:border-gray-700"
              >
                <div className={`w-12 h-12 ${stat.bgLight} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className={`h-6 w-6 bg-gradient-to-r ${stat.gradient} bg-clip-text`} style={{ color: 'transparent', backgroundClip: 'text', WebkitBackgroundClip: 'text', background: `linear-gradient(to right, var(--tw-gradient-stops))` }} />
                  <div className={`absolute w-12 h-12 rounded-xl bg-gradient-to-r ${stat.gradient} opacity-0 group-hover:opacity-10 transition-opacity`} />
                </div>
                <p className="text-3xl font-bold text-gray-900 dark:text-white">{stat.value}</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">{stat.title}</p>
              </Link>
            );
          })}
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-4 gap-4 mb-8">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <Link
                key={index}
                to={action.link}
                className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-lg transition-all duration-300 flex items-center gap-4 group border border-gray-100 dark:border-gray-700"
              >
                <div className={`w-12 h-12 bg-gradient-to-r ${action.color} rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900 dark:text-white">{action.label}</p>
                </div>
                <Plus className="w-5 h-5 text-gray-400 group-hover:text-primary-600 transition-colors" />
              </Link>
            );
          })}
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Recent Join Requests */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-pink-100 dark:bg-pink-900/30 rounded-xl flex items-center justify-center">
                  <UserPlus className="w-5 h-5 text-pink-600 dark:text-pink-400" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Requests</h2>
              </div>
              <Link to="/admin/join-requests" className="text-primary-600 dark:text-primary-400 text-sm hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {summary?.recentJoinRequests?.length > 0 ? (
              <div className="space-y-4">
                {summary.recentJoinRequests.map(request => (
                  <div key={request._id} className="flex items-center justify-between py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-primary-400 to-cyan-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-medium text-sm">
                          {request.name?.charAt(0)?.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900 dark:text-white">{request.name}</p>
                        <p className="text-sm text-gray-500 dark:text-gray-400">{request.email}</p>
                      </div>
                    </div>
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      request.status === 'pending' 
                        ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400' 
                        : request.status === 'approved'
                        ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
                        : 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
                    }`}>
                      {request.status}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <UserPlus className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No recent requests</p>
              </div>
            )}
          </div>

          {/* Recent Messages */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-xl flex items-center justify-center">
                  <Mail className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
                </div>
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Recent Messages</h2>
              </div>
              <Link to="/admin/contacts" className="text-primary-600 dark:text-primary-400 text-sm hover:underline flex items-center gap-1">
                View All <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
            {summary?.recentContacts?.length > 0 ? (
              <div className="space-y-4">
                {summary.recentContacts.map(contact => (
                  <div key={contact._id} className="py-3 border-b border-gray-100 dark:border-gray-700 last:border-0">
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-gray-900 dark:text-white">{contact.name}</p>
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                        contact.status === 'unread' 
                          ? 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400' 
                          : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
                      }`}>
                        {contact.status}
                      </span>
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{contact.subject}</p>
                    <p className="text-xs text-gray-400 dark:text-gray-500 mt-1 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {formatDate(contact.createdAt)}
                    </p>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-8">
                <Mail className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
                <p className="text-gray-500 dark:text-gray-400">No recent messages</p>
              </div>
            )}
          </div>

          {/* Activity Summary */}
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-sm p-6 border border-gray-100 dark:border-gray-700">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-green-600 dark:text-green-400" />
              </div>
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Quick Overview</h2>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <span className="text-gray-600 dark:text-gray-400">Pending Requests</span>
                <span className="text-2xl font-bold text-yellow-600 dark:text-yellow-400">
                  {summary?.pendingCounts?.joinRequests || 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <span className="text-gray-600 dark:text-gray-400">Unread Messages</span>
                <span className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                  {summary?.pendingCounts?.contacts || 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <span className="text-gray-600 dark:text-gray-400">Upcoming Events</span>
                <span className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                  {summary?.pendingCounts?.upcomingEvents || 0}
                </span>
              </div>
              <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
                <span className="text-gray-600 dark:text-gray-400">Active Projects</span>
                <span className="text-2xl font-bold text-green-600 dark:text-green-400">
                  {summary?.pendingCounts?.activeProjects || 0}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
