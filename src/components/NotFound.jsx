import React from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { AlertTriangle, Home, ArrowLeft } from 'lucide-react';

export default function NotFound() {
  const { setViewMode } = useOrderStore();

  const handleGoHome = () => {
    // Safely reset the view back to the main dashboard
    setViewMode('orders');
    // If you are using react-router-dom, use navigate('/') instead
    window.location.href = '/';
  };

  return (
    <div className="min-h-screen bg-base-200 text-base-content font-sans antialiased flex items-center justify-center p-4">
      <div className="max-w-md w-full text-center space-y-8 p-8 card bg-base-100 border border-base-300 shadow-xl items-center">
        
        {/* Animated Warning Icon Container */}
        <div className="relative">
          <div className="absolute inset-0 bg-error/20 rounded-full blur-xl animate-pulse"></div>
          <div className="relative p-5 bg-error/10 text-error rounded-full border border-error/20">
            <AlertTriangle className="h-16 w-16" />
          </div>
        </div>

        {/* Error Code & Text Header */}
        <div className="space-y-2">
          <h1 className="text-7xl font-black tracking-tighter text-base-content/30 select-none">
            404
          </h1>
          <h2 className="text-2xl font-bold tracking-tight">
            Pipeline Route Not Found
          </h2>
          <p className="text-sm opacity-60 leading-relaxed max-w-xs mx-auto">
            The data segment or page coordinate you are attempting to access does not exist or has been shifted out of the active pipeline.
          </p>
        </div>

        {/* Decorative Divider */}
        <div className="divider opacity-40 w-full m-0"></div>

        {/* Interactive Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-3 w-full justify-center">
          <button 
            onClick={() => window.history.back()}
            className="btn btn-outline border-base-300 gap-2 h-11 min-h-0 sm:flex-1 text-sm font-bold"
          >
            <ArrowLeft className="h-4 w-4" />
            Go Back
          </button>
          
          <button 
            onClick={handleGoHome}
            className="btn btn-primary gap-2 h-11 min-h-0 sm:flex-1 text-sm font-bold shadow-md shadow-primary/20"
          >
            <Home className="h-4 w-4" />
            Return Core
          </button>
        </div>

      </div>
    </div>
  );
}