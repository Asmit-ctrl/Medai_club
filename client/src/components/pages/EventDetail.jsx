import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ArrowLeft, 
  Calendar, 
  MapPin, 
  Clock, 
  ExternalLink, 
  Users,
  Tag,
  Share2,
  CalendarPlus
} from 'lucide-react';
import { eventService } from '../../services/dataService';
import Loading from '../common/Loading';
import { formatDate, getStatusColor } from '../../utils/helpers';

const EventDetail = () => {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchEvent();
  }, [id]);

  const fetchEvent = async () => {
    try {
      const response = await eventService.getById(id);
      // Handle nested response structure
      setEvent(response.data?.data || response.data || null);
    } catch (error) {
      console.error('Error fetching event:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: event.title,
          text: event.description?.substring(0, 100) + '...',
          url: window.location.href
        });
      } catch (err) {
        console.log('Share cancelled');
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) return <Loading fullScreen />;

  if (!event) {
    return (
      <div className="min-h-screen pt-20 section-gradient flex items-center justify-center">
        <div className="text-center bg-white dark:bg-gray-800 rounded-3xl shadow-xl p-12">
          <div className="w-20 h-20 bg-gray-100 dark:bg-gray-700 rounded-2xl flex items-center justify-center mx-auto mb-6">
            <Calendar className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">Event Not Found</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-6">The event you're looking for doesn't exist or has been removed.</p>
          <Link to="/events" className="btn-primary">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Events
          </Link>
        </div>
      </div>
    );
  }

  const isPast = new Date(event.date) < new Date();
  const isOngoing = event.status === 'ongoing';

  const getStatusBadge = () => {
    if (isOngoing) {
      return (
        <span className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full text-sm font-semibold shadow-lg animate-pulse">
          🔴 Live Now
        </span>
      );
    }
    if (isPast) {
      return (
        <span className="px-4 py-2 bg-gray-500 text-white rounded-full text-sm font-semibold">
          Completed
        </span>
      );
    }
    return (
      <span className="px-4 py-2 bg-gradient-to-r from-primary-600 to-cyan-600 text-white rounded-full text-sm font-semibold shadow-lg">
        Upcoming
      </span>
    );
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="relative py-16 overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 section-gradient" />
        {event.image && (
          <div className="absolute inset-0">
            <img
              src={event.image}
              alt={event.title}
              className="w-full h-full object-cover opacity-10 dark:opacity-5"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/50 to-white dark:via-gray-900/50 dark:to-gray-900" />
          </div>
        )}

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          {/* Back Link */}
          <Link
            to="/events"
            className="inline-flex items-center text-gray-600 dark:text-gray-400 hover:text-primary-600 dark:hover:text-primary-400 mb-8 group"
          >
            <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
            Back to Events
          </Link>

          <div className="flex flex-wrap items-center gap-3 mb-6">
            {getStatusBadge()}
            <span className="px-4 py-2 bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium capitalize border border-gray-200 dark:border-gray-700">
              <Tag className="w-3.5 h-3.5 inline mr-1.5" />
              {event.category}
            </span>
          </div>

          <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white mb-8 max-w-4xl">
            {event.title}
          </h1>

          <div className="flex flex-wrap gap-6 text-gray-700 dark:text-gray-300">
            <div className="flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-xl">
              <Calendar className="w-5 h-5 text-primary-600 dark:text-primary-400" />
              <span className="font-medium">
                {formatDate(event.date)}
                {event.endDate && ` - ${formatDate(event.endDate)}`}
              </span>
            </div>
            {event.time && (
              <div className="flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-xl">
                <Clock className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span className="font-medium">{event.time}</span>
              </div>
            )}
            {event.location && (
              <div className="flex items-center gap-2 bg-white/60 dark:bg-gray-800/60 backdrop-blur-sm px-4 py-2 rounded-xl">
                <MapPin className="w-5 h-5 text-primary-600 dark:text-primary-400" />
                <span className="font-medium">{event.location}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-8">
              {event.image && (
                <div className="rounded-3xl overflow-hidden shadow-2xl">
                  <img
                    src={event.image}
                    alt={event.title}
                    className="w-full h-[400px] object-cover"
                  />
                </div>
              )}

              <div className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8">
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-xl flex items-center justify-center">
                    <Users className="w-5 h-5 text-white" />
                  </div>
                  About This Event
                </h2>
                <div className="prose prose-lg dark:prose-invert max-w-none">
                  {event.description?.split('\n').map((paragraph, index) => (
                    <p key={index} className="text-gray-700 dark:text-gray-300 mb-4 leading-relaxed">
                      {paragraph}
                    </p>
                  ))}
                </div>
              </div>

              {/* Tags if any */}
              {event.tags && event.tags.length > 0 && (
                <div className="flex flex-wrap gap-2">
                  {event.tags.map((tag, i) => (
                    <span
                      key={i}
                      className="px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-3xl p-8 sticky top-24 space-y-6">
                <h3 className="text-xl font-bold text-gray-900 dark:text-white">Event Details</h3>
                
                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                      <Calendar className="w-6 h-6 text-primary-600 dark:text-primary-400" />
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900 dark:text-white">Date</p>
                      <p className="text-gray-600 dark:text-gray-400">{formatDate(event.date)}</p>
                      {event.endDate && (
                        <p className="text-gray-600 dark:text-gray-400">to {formatDate(event.endDate)}</p>
                      )}
                    </div>
                  </div>
                  
                  {event.time && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-cyan-100 dark:bg-cyan-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <Clock className="w-6 h-6 text-cyan-600 dark:text-cyan-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Time</p>
                        <p className="text-gray-600 dark:text-gray-400">{event.time}</p>
                      </div>
                    </div>
                  )}
                  
                  {event.location && (
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
                        <MapPin className="w-6 h-6 text-green-600 dark:text-green-400" />
                      </div>
                      <div>
                        <p className="font-semibold text-gray-900 dark:text-white">Location</p>
                        <p className="text-gray-600 dark:text-gray-400">{event.location}</p>
                      </div>
                    </div>
                  )}
                </div>

                <div className="border-t border-gray-200 dark:border-gray-700 pt-6 space-y-3">
                  {!isPast && event.registrationLink && (
                    <a
                      href={event.registrationLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gradient-to-r from-primary-600 to-cyan-600 hover:from-primary-700 hover:to-cyan-700 text-white rounded-2xl font-semibold shadow-xl hover:shadow-2xl transition-all duration-300"
                    >
                      <CalendarPlus className="w-5 h-5" />
                      Register Now
                    </a>
                  )}

                  <button
                    onClick={handleShare}
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-4 bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-300 rounded-2xl font-semibold transition-colors"
                  >
                    <Share2 className="w-5 h-5" />
                    Share Event
                  </button>

                  {isPast && (
                    <div className="p-4 bg-gray-200 dark:bg-gray-700 rounded-2xl text-center">
                      <p className="text-gray-600 dark:text-gray-400 font-medium">
                        This event has ended
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Events CTA */}
      <section className="py-12 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Explore More Events
          </h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Discover other exciting events from Med AI Club
          </p>
          <Link
            to="/events"
            className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-primary-600 to-cyan-600 hover:from-primary-700 hover:to-cyan-700 text-white rounded-2xl font-semibold shadow-lg hover:shadow-xl transition-all duration-300"
          >
            View All Events
            <ExternalLink className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default EventDetail;
