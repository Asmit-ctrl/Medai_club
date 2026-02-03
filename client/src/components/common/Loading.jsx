import { Sparkles } from 'lucide-react';

const Loading = ({ fullScreen = false, text = 'Loading...' }) => {
  const content = (
    <div className="flex flex-col items-center justify-center gap-4">
      {/* Animated Logo */}
      <div className="relative">
        <div className="w-16 h-16 bg-gradient-to-br from-primary-600 to-cyan-600 rounded-2xl flex items-center justify-center animate-pulse shadow-glow">
          <Sparkles className="w-8 h-8 text-white" />
        </div>
        {/* Rotating ring */}
        <div className="absolute inset-0 border-2 border-transparent border-t-primary-600 border-r-cyan-600 rounded-2xl animate-spin" style={{ animationDuration: '1s' }} />
      </div>
      
      {/* Loading Text */}
      <p className="text-gray-600 dark:text-gray-400 font-medium animate-pulse">
        {text}
      </p>
      
      {/* Animated dots */}
      <div className="flex gap-1">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className="w-2 h-2 bg-gradient-to-r from-primary-600 to-cyan-600 rounded-full animate-bounce"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
        ))}
      </div>
    </div>
  );

  if (fullScreen) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
        {content}
      </div>
    );
  }

  return (
    <div className="flex items-center justify-center py-12">
      {content}
    </div>
  );
};

export default Loading;
