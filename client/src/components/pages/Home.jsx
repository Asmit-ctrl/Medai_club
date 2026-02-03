import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  Users, Calendar, Code, ArrowRight, 
  ChevronRight, Sparkles, Lightbulb, Rocket, Heart
} from 'lucide-react';
import { contentService, eventService, projectService } from '../../services/dataService';
import Loading from '../common/Loading';

const Home = () => {
  const [content, setContent] = useState(null);
  const [stats, setStats] = useState([]);
  const [upcomingEvents, setUpcomingEvents] = useState([]);
  const [featuredProjects, setFeaturedProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [contentRes, statsRes, eventsRes, projectsRes] = await Promise.all([
        contentService.getPageContent('home'),
        contentService.getStats(),
        eventService.getAll({ status: 'upcoming', limit: 3 }),
        projectService.getAll({ featured: 'true', limit: 3 })
      ]);
      
      // Handle nested response structure: axios wraps in data, API wraps in data
      setContent(contentRes.data?.data || contentRes.data || null);
      setStats(statsRes.data?.data || statsRes.data || []);
      setUpcomingEvents(eventsRes.data?.upcoming || []);
      setFeaturedProjects(projectsRes.data?.data || []);
    } catch (error) {
      console.error('Error fetching home data:', error);
    } finally {
      setLoading(false);
    }
  };

  const opportunities = [
    { 
      icon: Lightbulb, 
      title: 'Learn & Innovate', 
      description: 'Dive into AI and healthcare technology with hands-on projects'
    },
    { 
      icon: Users, 
      title: 'Build Together', 
      description: 'Collaborate with passionate peers who share your vision'
    },
    { 
      icon: Rocket, 
      title: 'Launch Ideas', 
      description: 'Turn your innovative concepts into real-world solutions'
    },
    { 
      icon: Heart, 
      title: 'Make Impact', 
      description: 'Create technology that saves lives and improves healthcare'
    },
  ];

  if (loading) return <Loading fullScreen />;

  const heroContent = content?.hero || {};

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-900">
          {/* Floating Particles */}
          {[...Array(20)].map((_, i) => (
            <div
              key={i}
              className="absolute rounded-full bg-primary-500/10 dark:bg-cyan-400/10 animate-float"
              style={{
                width: Math.random() * 100 + 50,
                height: Math.random() * 100 + 50,
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 5}s`,
                animationDuration: `${Math.random() * 5 + 5}s`,
              }}
            />
          ))}
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center pt-20">
          <div className="animate-fadeIn">
            {/* Logo */}
            <div className="inline-block mb-8 animate-float">
              <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 mx-auto bg-gradient-to-br from-primary-600 to-cyan-600 rounded-3xl flex items-center justify-center shadow-glow-lg">
                  <Sparkles className="w-16 h-16 md:w-20 md:h-20 text-white" />
                </div>
                <div 
                  className="absolute inset-0 blur-3xl opacity-30 bg-gradient-to-br from-primary-600 to-cyan-600 rounded-full"
                />
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 bg-gradient-to-r from-primary-600 via-cyan-600 to-teal-600 dark:from-blue-400 dark:via-cyan-400 dark:to-teal-400 bg-clip-text text-transparent">
              {heroContent.title || 'Medi AI'}
            </h1>

            <p className="text-xl md:text-2xl text-gray-700 dark:text-gray-300 mb-4">
              {heroContent.subtitle || 'Where Technology Meets Empathy'}
            </p>

            <p className="text-gray-600 dark:text-gray-400 mb-12 max-w-2xl mx-auto">
              {heroContent.description || 'A student-driven club at Bennett University pioneering the future of AI in healthcare. Join us to innovate, collaborate, and make a real-world impact.'}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/join">
                <button className="group px-8 py-4 bg-gradient-to-r from-primary-600 to-cyan-600 hover:from-primary-700 hover:to-cyan-700 text-white font-semibold rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02] flex items-center justify-center gap-2">
                  <Sparkles className="w-5 h-5 group-hover:rotate-12 transition-transform" />
                  {heroContent.ctaText || 'Join Our Mission'}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </Link>
              <Link to="/projects">
                <button className="px-8 py-4 border-2 border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 font-semibold rounded-xl hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-300">
                  View Projects
                </button>
              </Link>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-gray-400 dark:border-gray-600 rounded-full p-1">
            <div className="w-1.5 h-3 bg-gray-400 dark:bg-gray-600 rounded-full mx-auto" />
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="relative py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16 animate-fadeIn">
            <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Why Join Medi AI?
            </h2>
            <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Be part of something bigger. Shape the future of healthcare technology with us.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {opportunities.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="relative group animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="relative p-8 bg-gradient-to-br from-white to-gray-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden h-full hover:-translate-y-2 hover:shadow-xl transition-all duration-300">
                    {/* Gradient Overlay on Hover */}
                    <div className="absolute inset-0 bg-gradient-to-br from-primary-500/5 to-cyan-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    
                    {/* Glow Effect */}
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-2xl blur-lg opacity-0 group-hover:opacity-20 transition-opacity duration-300"></div>
                    
                    <div className="relative">
                      <div className="w-16 h-16 mb-6 bg-gradient-to-br from-primary-100 to-cyan-100 dark:from-primary-900/30 dark:to-cyan-900/30 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                        <Icon className="w-8 h-8 text-primary-600 dark:text-cyan-400" />
                      </div>
                      <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-3">{item.title}</h3>
                      <p className="text-gray-600 dark:text-gray-400">{item.description}</p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      {stats.length > 0 && (
        <section className="py-16 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={stat.key || index} className="text-center animate-fadeIn" style={{ animationDelay: `${index * 0.1}s` }}>
                  <div className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}+
                  </div>
                  <div className="text-gray-600 dark:text-gray-400 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Events Section */}
      {upcomingEvents.length > 0 && (
        <section className="py-20 bg-white dark:bg-gray-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Upcoming Events
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Don't miss our upcoming activities</p>
              </div>
              <Link
                to="/events"
                className="hidden md:inline-flex items-center text-primary-600 dark:text-cyan-400 font-medium hover:gap-2 transition-all"
              >
                View All Events
                <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {upcomingEvents.map((event, index) => (
                <div 
                  key={event._id} 
                  className="group bg-white dark:bg-gray-700 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-600 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {event.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={event.image}
                        alt={event.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <div className="flex items-center text-sm text-primary-600 dark:text-cyan-400 mb-2">
                      <Calendar className="h-4 w-4 mr-2" />
                      {new Date(event.date).toLocaleDateString('en-US', {
                        month: 'long',
                        day: 'numeric',
                        year: 'numeric'
                      })}
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{event.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {event.shortDescription || event.description}
                    </p>
                    <Link
                      to={`/events/${event._id}`}
                      className="inline-flex items-center text-primary-600 dark:text-cyan-400 font-medium hover:gap-2 transition-all"
                    >
                      Learn More
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/events" className="btn-primary">
                View All Events
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Featured Projects Section */}
      {featuredProjects.length > 0 && (
        <section className="py-20 bg-gray-50 dark:bg-gray-900">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center mb-12">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
                  Featured Projects
                </h2>
                <p className="text-gray-600 dark:text-gray-400 mt-2">Explore our innovative AI healthcare projects</p>
              </div>
              <Link
                to="/projects"
                className="hidden md:inline-flex items-center text-primary-600 dark:text-cyan-400 font-medium hover:gap-2 transition-all"
              >
                View All Projects
                <ChevronRight className="ml-1 h-5 w-5" />
              </Link>
            </div>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredProjects.map((project, index) => (
                <div 
                  key={project._id} 
                  className="group bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden border border-gray-100 dark:border-gray-700 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  {project.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                    <p className="text-gray-600 dark:text-gray-400 text-sm mb-4 line-clamp-2">
                      {project.shortDescription || project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tags?.slice(0, 3).map(tag => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-gradient-to-r from-primary-100 to-cyan-100 dark:from-primary-900/30 dark:to-cyan-900/30 text-primary-700 dark:text-cyan-300 text-xs font-medium rounded-full"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <Link
                      to={`/projects/${project._id}`}
                      className="inline-flex items-center text-primary-600 dark:text-cyan-400 font-medium hover:gap-2 transition-all"
                    >
                      View Project
                      <ArrowRight className="ml-1 h-4 w-4" />
                    </Link>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-8 text-center md:hidden">
              <Link to="/projects" className="btn-primary">
                View All Projects
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary-600 to-cyan-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to Join Our Community?
          </h2>
          <p className="text-xl text-white/80 mb-8 max-w-2xl mx-auto">
            Be part of a community that's shaping the future of healthcare through AI innovation.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/join"
              className="inline-flex items-center justify-center px-8 py-4 bg-white text-primary-700 font-semibold rounded-xl hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl hover:scale-[1.02]"
            >
              Apply Now
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center px-8 py-4 border-2 border-white text-white font-semibold rounded-xl hover:bg-white/10 transition-all duration-300"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
