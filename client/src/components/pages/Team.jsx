import { useState, useEffect } from 'react';
import { User, Search, Filter } from 'lucide-react';
import toast from 'react-hot-toast';
import { teamService } from '../../services/dataService';

export default function Team() {
  const [teamMembers, setTeamMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  // Default departments/categories structure
  const defaultDepartments = [
    {
      name: 'Tech',
      members: [
        { name: 'Tushar Pandey', role: 'Head' },
        { name: 'Krati Khanna', role: 'Sub-Head' },
        { name: 'Aarav Singh Bisht', role: 'Member' },
        { name: 'Aradhya Sharma', role: 'Member' },
        { name: 'Vibhav Sharma', role: 'Member' },
        { name: 'Nehal Mishra', role: 'Member' },
        { name: 'Shubham Yadav', role: 'Member' },
        { name: 'Khabiha Soni', role: 'Member' },
        { name: 'Pushkar Vijay Kumar', role: 'Member' },
      ],
    },
    {
      name: 'Research',
      members: [
        { name: 'Suraash', role: 'Head' },
        { name: 'Mohit Kushwaha', role: 'Sub-Head' },
        { name: 'Kuhil Jain', role: 'Member' },
        { name: 'Mudit Agrawal', role: 'Member' },
        { name: 'Jaanvi Pandey', role: 'Member' },
        { name: 'Pranima Sharma', role: 'Member' },
        { name: 'Anshika Bhadauria', role: 'Member' },
        { name: 'Akshita', role: 'Member' },
        { name: 'Shaurya Chauhan', role: 'Member' },
      ],
    },
    {
      name: 'Management',
      members: [
        { name: 'Shivang Duggal', role: 'Head' },
        { name: 'Ojas Vats', role: 'Sub-Head' },
        { name: 'Saksham Porwal', role: 'Member' },
        { name: 'Adithyan Menon', role: 'Member' },
        { name: 'Gudarshan Yadev', role: 'Member' },
        { name: 'Ishita Tayal', role: 'Member' },
        { name: 'Avika Mittal', role: 'Member' },
        { name: 'Ankit Agrahani', role: 'Member' },
      ],
    },
    {
      name: 'PR and Outreach',
      members: [
        { name: 'Divyam Thakur', role: 'Head' },
        { name: 'Vedika Vyas', role: 'Sub-Head' },
        { name: 'Shubham Raj', role: 'Member' },
        { name: 'Aditya Kushwaha', role: 'Member' },
        { name: 'Swati Samantaray', role: 'Member' },
      ],
    },
    {
      name: 'Multimedia and Social Media',
      members: [
        { name: 'Sagar Yadav', role: 'Head' },
        { name: 'Anushka Jain', role: 'Sub-Head' },
        { name: 'Deepak Bansal', role: 'Member' },
        { name: 'Priyanshi Goyal', role: 'Member' },
      ],
    },
  ];

  const categories = ['All', 'Tech', 'Research', 'Management', 'PR and Outreach', 'Multimedia and Social Media'];

  useEffect(() => {
    fetchTeamMembers();
  }, []);

  const fetchTeamMembers = async () => {
    try {
      const response = await teamService.getAll();
      // API returns { success: true, data: [...], grouped: {...} }
      const membersData = response.data?.data || response.data || [];
      if (Array.isArray(membersData) && membersData.length > 0) {
        setTeamMembers(membersData);
      }
      setLoading(false);
    } catch (error) {
      console.error('Error fetching team members:', error);
      // Use default departments if API fails
      setLoading(false);
    }
  };

  const getRoleBadgeColor = (role) => {
    if (role === 'Head') return 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg shadow-blue-500/30';
    if (role === 'Sub-Head') return 'bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/30';
    return 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300';
  };

  const getInitials = (name) => {
    const parts = name.split(' ');
    if (parts.length >= 2) {
      return parts[0][0] + parts[1][0];
    }
    return name.slice(0, 2).toUpperCase();
  };

  // Use API data if available, otherwise use default departments
  const departments = teamMembers.length > 0 
    ? groupMembersByDepartment(teamMembers)
    : defaultDepartments;

  function groupMembersByDepartment(members) {
    const grouped = {};
    members.forEach(member => {
      const dept = member.department || member.category || 'Other';
      if (!grouped[dept]) {
        grouped[dept] = [];
      }
      grouped[dept].push(member);
    });
    return Object.keys(grouped).map(name => ({
      name,
      members: grouped[name]
    }));
  }

  const filteredDepartments = selectedCategory === 'All'
    ? departments
    : departments.filter(dept => dept.name === selectedCategory);

  const searchFilteredDepartments = filteredDepartments.map(dept => ({
    ...dept,
    members: dept.members.filter(member =>
      member.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
      member.role?.toLowerCase().includes(searchTerm.toLowerCase())
    )
  })).filter(dept => dept.members.length > 0);

  if (loading) {
    return (
      <div className="min-h-screen pt-20 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fade-in">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Our Team
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              Meet the passionate individuals driving innovation at Medi AI
            </p>
          </div>
        </div>
      </section>

      {/* Filter Section */}
      <section className="py-6 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-20 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Search Bar */}
            <div className="relative w-full md:w-80">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Search team members..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-3 flex-wrap justify-center">
              <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                <Filter className="w-5 h-5" />
                <span className="hidden sm:inline">Department:</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {categories.map((category) => (
                  <button
                    key={category}
                    onClick={() => setSelectedCategory(category)}
                    className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                      selectedCategory === category
                        ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white shadow-lg'
                        : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Departments */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {searchFilteredDepartments.length === 0 ? (
            <div className="text-center py-20">
              <User className="w-20 h-20 text-gray-400 mx-auto mb-4" />
              <p className="text-gray-600 dark:text-gray-400 text-xl">
                No team members found matching your criteria
              </p>
            </div>
          ) : (
            searchFilteredDepartments.map((dept, deptIndex) => (
              <div key={deptIndex} className="animate-fade-in">
                {/* Department Header */}
                <div className="text-center mb-12">
                  <h2 className="text-3xl md:text-4xl font-bold mb-3 bg-gradient-to-r from-blue-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                    {dept.name}
                  </h2>
                  <div className="w-24 h-1 bg-gradient-to-r from-blue-600 to-cyan-600 mx-auto rounded-full"></div>
                </div>

                {/* Members Grid */}
                <div className="flex flex-wrap justify-center gap-8">
                  {dept.members.map((member, memberIndex) => (
                    <div
                      key={memberIndex}
                      className="group w-40 transform hover:-translate-y-3 hover:scale-105 transition-all duration-300"
                    >
                      <div className="relative">
                        {/* Glow Effect Background */}
                        <div className="absolute -inset-2 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-3xl opacity-0 group-hover:opacity-20 blur-xl transition-all duration-300"></div>
                        
                        <div className="relative bg-white dark:bg-gray-700 rounded-3xl p-5 shadow-xl hover:shadow-2xl transition-all border-2 border-transparent group-hover:border-blue-200 dark:group-hover:border-blue-700">
                          {/* Photo Circle with Initials */}
                          <div className="relative mb-4">
                            <div className="w-28 h-28 mx-auto rounded-full bg-gradient-to-br from-blue-500 via-cyan-500 to-teal-500 flex items-center justify-center text-white shadow-lg group-hover:shadow-2xl transition-all overflow-hidden">
                              {member.image ? (
                                <img 
                                  src={member.image} 
                                  alt={member.name}
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div className="text-2xl font-bold">
                                  {getInitials(member.name)}
                                </div>
                              )}
                            </div>
                            
                            {/* User Icon Overlay */}
                            <div className="absolute bottom-0 right-2 w-8 h-8 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center border-2 border-blue-500 shadow-lg">
                              <User className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                            </div>
                          </div>

                          {/* Name */}
                          <h3 className="text-center font-semibold mb-3 text-sm leading-tight min-h-[2.5rem] flex items-center justify-center text-gray-900 dark:text-white px-1">
                            {member.name}
                          </h3>

                          {/* Role Badge */}
                          <div className={`text-center text-xs px-3 py-2 rounded-full font-medium ${getRoleBadgeColor(member.role)} transition-all`}>
                            {member.role}
                          </div>

                          {/* Social Links (if available) */}
                          {(member.linkedin || member.github) && (
                            <div className="flex justify-center gap-2 mt-3">
                              {member.linkedin && (
                                <a
                                  href={member.linkedin}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 bg-gray-100 dark:bg-gray-600 rounded-full hover:bg-blue-100 dark:hover:bg-blue-900 transition-colors"
                                >
                                  <svg className="w-4 h-4 text-blue-600" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                                  </svg>
                                </a>
                              )}
                              {member.github && (
                                <a
                                  href={member.github}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="p-1.5 bg-gray-100 dark:bg-gray-600 rounded-full hover:bg-gray-200 dark:hover:bg-gray-500 transition-colors"
                                >
                                  <svg className="w-4 h-4 text-gray-700 dark:text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                                  </svg>
                                </a>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Join CTA Section */}
      <section className="py-20 bg-gradient-to-br from-blue-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Want to Join Our Team?
          </h2>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            We're always looking for passionate individuals to join our mission of 
            revolutionizing healthcare with AI.
          </p>
          <a
            href="/join"
            className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 hover:bg-gray-100 font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all"
          >
            Apply Now
          </a>
        </div>
      </section>
    </div>
  );
}
