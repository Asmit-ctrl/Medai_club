import { useState, useEffect } from 'react';
import { Target, Eye, Heart, Lightbulb, Zap, ChevronDown, ChevronUp } from 'lucide-react';
import { contentService } from '../../services/dataService';
import Loading from '../common/Loading';

const About = () => {
  const [content, setContent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [openFaq, setOpenFaq] = useState(null);

  useEffect(() => {
    fetchContent();
  }, []);

  const fetchContent = async () => {
    try {
      const response = await contentService.getPageContent('about');
      // Handle nested response structure
      setContent(response.data?.data || response.data || null);
    } catch (error) {
      console.error('Error fetching about content:', error);
    } finally {
      setLoading(false);
    }
  };

  const faqs = [
    {
      question: 'Who can join Medi AI?',
      answer: 'Medi AI welcomes students from all backgrounds! Whether you\'re studying computer science, biotechnology, medicine, or any other field, if you\'re passionate about AI and healthcare, you\'re invited to join us.'
    },
    {
      question: 'Do I need prior AI or programming experience?',
      answer: 'Not at all! We offer beginner-friendly workshops and mentorship to help you learn. If you already have experience, there are advanced projects and leadership opportunities available.'
    },
    {
      question: 'What kind of projects does Medi AI work on?',
      answer: 'We focus on practical AI applications in healthcare, including disease prediction models, medical imaging analysis, healthcare chatbots, and data-driven diagnostic tools. All projects aim to solve real-world healthcare challenges.'
    },
    {
      question: 'How can I get involved?',
      answer: 'You can join by attending our events, participating in workshops, contributing to projects, or applying for a team position. Visit our Contact/Join Us page to get started or reach out to us at medi.ai@bennett.edu.in.'
    }
  ];

  const coreValues = [
    {
      icon: Heart,
      title: 'Empathy First',
      description: 'Every solution we build is grounded in compassion for patients and healthcare workers.'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Pushing boundaries with cutting-edge AI to create transformative healthcare solutions.'
    },
    {
      icon: Zap,
      title: 'Impact',
      description: 'Focused on real-world applications that save lives and improve healthcare access.'
    }
  ];

  if (loading) return <Loading fullScreen />;

  const mainContent = content?.main || {};
  const visionContent = content?.vision || {};
  const missionContent = content?.mission || {};

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 via-cyan-50 to-teal-50 dark:from-gray-900 dark:via-blue-950 dark:to-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fadeIn">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              {mainContent.title || 'About Medi AI'}
            </h1>
            <p className="text-xl text-gray-700 dark:text-gray-300 max-w-3xl mx-auto">
              {mainContent.description || 'Where Technology and Empathy Collide'}
            </p>
          </div>
        </div>
      </section>

      {/* Vision & Mission Cards */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fadeIn">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Vision & Mission
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Vision Card */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 animate-fadeIn">
              <Eye className="w-16 h-16 mb-4 text-primary-600 dark:text-cyan-400" />
              <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                {visionContent.title || 'Our Vision'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {visionContent.description || 'A future where advanced AI and real-world health data converge to solve healthcare\'s most critical challenges. We envision intelligent tools that make early detection of life-threatening diseases accessible and accurate—empowering clinicians and saving lives.'}
              </p>
            </div>

            {/* Mission Card */}
            <div className="p-8 bg-gradient-to-br from-blue-50 to-cyan-50 dark:from-gray-700 dark:to-gray-800 rounded-2xl hover:shadow-xl transition-all hover:-translate-y-1 animate-fadeIn" style={{ animationDelay: '0.1s' }}>
              <Target className="w-16 h-16 mb-4 text-primary-600 dark:text-cyan-400" />
              <h3 className="text-3xl font-bold mb-4 text-gray-900 dark:text-white">
                {missionContent.title || 'Our Mission'}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                {missionContent.description || 'To be at the forefront of healthcare innovation, transforming medical data into intelligent, life-saving solutions. We pioneer AI applications that provide tangible breakthroughs in diagnostics, acting as a powerful ally to healthcare professionals worldwide.'}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What We Do Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fadeIn">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent text-center">
              What We Do
            </h2>
            <div className="space-y-6 text-gray-600 dark:text-gray-400 text-lg leading-relaxed">
              <p>
                At Bennett University, we are <strong className="text-gray-900 dark:text-white">Medi AI</strong>—a movement where technology meets empathy. We believe artificial intelligence holds the key to solving healthcare's most pressing challenges.
              </p>
              <p>
                We're a community of creators, innovators, and problem-solvers bridging healthcare gaps through apps, research, and inspiring events. Every project is driven by one purpose: <strong className="text-gray-900 dark:text-white">making a real-world impact</strong>.
              </p>
              <p>
                This is more than a club—it's a launchpad. As a new, fast-paced team, you won't just be a member; <strong className="text-gray-900 dark:text-white">you'll be a founder</strong>. Join us to gain hands-on experience and transform healthcare through AI.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-white dark:bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12 animate-fadeIn">
            <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent">
              Our Core Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {coreValues.map((value, index) => {
              const Icon = value.icon;
              return (
                <div
                  key={index}
                  className="p-6 text-center hover:shadow-xl transition-all rounded-2xl bg-gray-50 dark:bg-gray-700 animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <Icon className="w-12 h-12 mx-auto mb-4 text-primary-600 dark:text-cyan-400" />
                  <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-white">{value.title}</h3>
                  <p className="text-gray-600 dark:text-gray-400">{value.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FAQs Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="animate-fadeIn">
            <h2 className="text-4xl font-bold mb-8 bg-gradient-to-r from-primary-600 to-cyan-600 dark:from-blue-400 dark:to-cyan-400 bg-clip-text text-transparent text-center">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {faqs.map((faq, index) => (
                <div
                  key={index}
                  className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl shadow-sm overflow-hidden animate-fadeIn"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <button
                    onClick={() => setOpenFaq(openFaq === index ? null : index)}
                    className="w-full px-6 py-4 text-left flex justify-between items-center hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors"
                  >
                    <span className="text-lg font-medium text-gray-900 dark:text-white">
                      {faq.question}
                    </span>
                    {openFaq === index ? (
                      <ChevronUp className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-gray-500 dark:text-gray-400" />
                    )}
                  </button>
                  {openFaq === index && (
                    <div className="px-6 pb-4 text-gray-600 dark:text-gray-400 animate-fadeIn">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
