import React from 'react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
  currentImage?: number;
  totalImages?: number;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'md', 
  message = 'Analyzing images...',
  currentImage,
  totalImages
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8'
  };

  return (
    <div className="flex flex-col items-center justify-center py-8 space-y-4">
      <div className="flex items-center space-x-2">
        <div className={`${sizeClasses[size]} animate-spin rounded-full border-2 border-blue-500 border-t-transparent`} />
        <div className="flex space-x-1">
          <div className="h-1 w-1 bg-blue-500 rounded-full animate-pulse" />
          <div className="h-1 w-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
          <div className="h-1 w-1 bg-blue-500 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
        </div>
      </div>
      {message && (
        <p className="text-sm text-gray-600 text-center">{message}</p>
      )}
      {currentImage !== undefined && totalImages !== undefined && (
        <div className="w-full max-w-xs">
          <div className="flex justify-between text-xs text-gray-500 mb-1">
            <span>Processing images</span>
            <span>{currentImage} / {totalImages}</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-blue-500 h-2 rounded-full transition-all duration-300"
              style={{ width: `${(currentImage / totalImages) * 100}%` }}
            />
          </div>
        </div>
      )}
    </div>
  );
};