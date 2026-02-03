import { useState, useEffect } from 'react';
import { 
  Cpu, 
  Sparkles, 
  AlertTriangle, 
  Brain, 
  Zap, 
  Code,
  MessageSquare,
  FileImage,
  Pill,
  Activity,
  Clock,
  Rocket
} from 'lucide-react';
import { contentService } from '../../services/dataService';
import Loading from '../common/Loading';

const AIShowcase = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await contentService.getPageContent('ai-showcase');
      // Handle nested response structure
      setContent(response.data?.data || response.data || null);
    } catch (error) {
      console.error('Error fetching AI showcase content:', error);
      // Set default content if API fails
      setContent({
        main: {
          status: 'under-development',
          title: 'AI Showcase',
          subtitle: 'Explore our AI-powered healthcare solutions'
        }
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading fullScreen />;

  const mainContent = content?.main || {};
  const isUnderDevelopment = mainContent.status === 'under-development';

  const upcomingFeatures = [
    {
      icon: Brain,
      title: 'Medical Text Analysis',
      description: 'AI-powered sentiment analysis and entity extraction from medical notes',
      tags: ['NLP', 'Sentiment', 'Entity Recognition'],
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'from-blue-50 to-cyan-50 dark:from-blue-900/20 dark:to-cyan-900/20'
    },
    {
      icon: FileImage,
      title: 'Image Classification',
      description: 'Deep learning models for medical image analysis and classification',
      tags: ['Computer Vision', 'CNN', 'Classification'],
      color: 'from-purple-500 to-pink-500',
      bgColor: 'from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20'
    },
    {
      icon: MessageSquare,
      title: 'Health Chatbot',
      description: 'Interactive AI assistant for health-related queries and information',
      tags: ['Chatbot', 'LLM', 'Healthcare'],
      color: 'from-green-500 to-emerald-500',
      bgColor: 'from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20'
    },
    {
      icon: Pill,
      title: 'Drug Interaction Checker',
      description: 'ML-based analysis to detect potential drug interactions',
      tags: ['ML', 'Drug Discovery', 'Safety'],
      color: 'from-orange-500 to-amber-500',
      bgColor: 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20'
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 section-gradient relative overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-10 left-10 w-32 h-32 bg-primary-400/10 rounded-full blur-xl animate-float" />
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-cyan-400/10 rounded-full blur-xl animate-float" style={{ animationDelay: '-2s' }} />
          <div className="absolute top-1/2 left-1/3 w-24 h-24 bg-purple-400/10 rounded-full blur-xl animate-float" style={{ animationDelay: '-4s' }} />
          
          {/* Grid Pattern */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(59,130,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(59,130,246,0.03)_1px,transparent_1px)] bg-[size:64px_64px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center">
            <div className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-2xl mb-8 shadow-xl">
              <Cpu className="w-8 h-8 text-white" />
              <span className="text-white font-semibold text-lg">AI Showcase</span>
            </div>
            <h1 className="text-5xl md:text-6xl font-bold mb-6 gradient-text">
              {mainContent.title || 'Experience AI in Healthcare'}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              {mainContent.description || 'Explore interactive demos showcasing the transformative power of artificial intelligence in medical applications'}
            </p>
          </div>
        </div>
      </section>

      {/* Under Development Notice */}
      {isUnderDevelopment && (
        <section className="py-20 bg-white dark:bg-gray-900">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/20 rounded-3xl p-12 border border-amber-200 dark:border-amber-800 relative overflow-hidden">
              {/* Decorative Elements */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-gradient-to-br from-amber-200 to-orange-200 dark:from-amber-700/30 dark:to-orange-700/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
              
              <div className="relative z-10 text-center">
                <div className="w-24 h-24 bg-gradient-to-r from-amber-500 to-orange-500 rounded-2xl flex items-center justify-center mx-auto mb-8 shadow-xl animate-bounce-slow">
                  <AlertTriangle className="w-12 h-12 text-white" />
                </div>
                <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
                  Coming Soon!
                </h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                  Our AI Showcase is currently being developed. We're building exciting interactive demos 
                  that will let you experience the power of AI in healthcare firsthand.
                </p>
                
                {/* Progress Indicator */}
                <div className="flex items-center justify-center gap-4 mb-8">
                  <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                  <span className="text-amber-700 dark:text-amber-300 font-medium">In Active Development</span>
                </div>

                {/* Quick Preview Cards */}
                <div className="grid md:grid-cols-3 gap-6 mt-12">
                  {[
                    { icon: Brain, title: 'NLP Analysis', desc: 'Medical text processing' },
                    { icon: Sparkles, title: 'Image AI', desc: 'Visual diagnostics' },
                    { icon: Zap, title: 'Fast Inference', desc: 'Real-time results' }
                  ].map((item, i) => (
                    <div key={i} className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/50 dark:border-gray-700/50">
                      <div className="w-12 h-12 bg-gradient-to-r from-primary-500 to-cyan-500 rounded-xl flex items-center justify-center mx-auto mb-4">
                        <item.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">{item.title}</h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{item.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Upcoming Features */}
      <section className="py-20 bg-gray-50 dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-300 rounded-full text-sm font-medium mb-4">
              <Rocket className="w-4 h-4" />
              What's Coming
            </span>
            <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
              Planned AI Demos
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
              Interactive demonstrations showcasing AI applications in healthcare
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {upcomingFeatures.map((feature, index) => (
              <div
                key={index}
                className={`bg-gradient-to-br ${feature.bgColor} rounded-3xl p-8 border border-white/50 dark:border-gray-700/50 hover:shadow-xl transition-all duration-300 group`}
              >
                <div className="flex items-start gap-5">
                  <div className={`w-16 h-16 bg-gradient-to-r ${feature.color} rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                      {feature.title}
                    </h3>
                    <p className="text-gray-700 dark:text-gray-300 mb-4">
                      {feature.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {feature.tags.map((tag, i) => (
                        <span
                          key={i}
                          className="px-3 py-1 bg-white/80 dark:bg-gray-900/50 text-gray-700 dark:text-gray-300 text-sm rounded-full font-medium"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technical Stack */}
      <section className="py-20 bg-white dark:bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              Powered By
            </h2>
            <p className="text-gray-600 dark:text-gray-400">
              Industry-leading AI frameworks and technologies
            </p>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { name: 'TensorFlow', desc: 'Deep Learning' },
              { name: 'PyTorch', desc: 'Neural Networks' },
              { name: 'Hugging Face', desc: 'NLP Models' },
              { name: 'OpenAI', desc: 'Language Models' },
              { name: 'scikit-learn', desc: 'Machine Learning' },
              { name: 'FastAPI', desc: 'API Backend' },
              { name: 'React', desc: 'Frontend' },
              { name: 'MongoDB', desc: 'Database' }
            ].map((tech, index) => (
              <div
                key={index}
                className="bg-gray-50 dark:bg-gray-800 rounded-2xl p-6 text-center hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
              >
                <Code className="w-8 h-8 text-primary-600 dark:text-primary-400 mx-auto mb-3" />
                <h3 className="font-semibold text-gray-900 dark:text-white">
                  {tech.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400">
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="py-12 bg-gray-100 dark:bg-gray-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-200 dark:border-gray-700 flex items-start gap-4">
            <div className="w-10 h-10 bg-amber-100 dark:bg-amber-900/30 rounded-xl flex items-center justify-center flex-shrink-0">
              <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 dark:text-white mb-2">Important Disclaimer</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                The AI demos on this page are for educational and demonstration purposes only. They are not intended 
                to provide medical advice, diagnosis, or treatment. Always consult with qualified healthcare professionals 
                for medical decisions. The models shown here are illustrative and should not be used for real clinical applications.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AIShowcase;
