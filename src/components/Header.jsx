import React from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { 
  RefreshCw, 
  LayoutDashboard, 
  Terminal, 
  Layers,
  Database
} from 'lucide-react';

export default function Header() {
  const { 
    viewMode, 
    loading, 
    logsLoading,
    setViewMode, 
    fetchOrders, 
    fetchSchedulerLogs 
  } = useOrderStore();

  const isGlobalLoading = loading || logsLoading;

  // Handle manual data refresh based on active view mode context
  const handleRefresh = () => {
    if (viewMode === 'orders') {
      fetchOrders();
    } else {
      fetchSchedulerLogs();
    }
  };

  return (
    <header className="navbar bg-base-100 shadow-sm border-b border-base-300 px-4 md:px-8 sticky top-0 z-50 transition-all duration-200">
      
      {/* ─── LEFT LOGO & BRANDING LAYER ─── */}
      <div className="flex-1 gap-2">
        <div className="p-2 bg-primary/10 rounded-xl text-primary hidden sm:inline-block">
          <Layers className="h-5 w-5" />
        </div>
        <div className="flex flex-col">
          <span className="text-base md:text-lg font-black tracking-tight flex items-center gap-1.5 text-base-content">
            OrderOps 
            <span className="text-primary font-bold text-xs px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20">
              Core v1.0
            </span>
          </span>
        </div>
      </div>

      {/* ─── RIGHT CONTROLS & NAVIGATION ACTIONS ─── */}
      <div className="flex-none gap-2.5">
        
        {/* View Mode Toggle Switch */}
        <div className="join border border-base-300 p-0.5 bg-base-200/50 rounded-xl">
          <button 
            onClick={() => setViewMode('orders')}
            className={`btn btn-sm join-item gap-1.5 rounded-lg border-none text-xs font-bold ${
              viewMode === 'orders' 
                ? 'btn-primary shadow-sm text-white' 
                : 'btn-ghost text-base-content/70 hover:bg-base-300/50'
            }`}
          >
            <LayoutDashboard className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Orders Grid</span>
          </button>
          
          <button 
            onClick={() => setViewMode('logs')}
            className={`btn btn-sm join-item gap-1.5 rounded-lg border-none text-xs font-bold ${
              viewMode === 'logs' 
                ? 'btn-primary shadow-sm text-white' 
                : 'btn-ghost text-base-content/70 hover:bg-base-300/50'
            }`}
          >
            <Terminal className="h-3.5 w-3.5" />
            <span className="hidden md:inline">Automation Logs</span>
          </button>
        </div>

        {/* Dynamic Contextual Refresh Button */}
        <button 
          onClick={handleRefresh} 
          disabled={isGlobalLoading}
          className="btn btn-square btn-sm btn-outline border-base-300 bg-base-100 hover:bg-base-200/80 rounded-xl disabled:bg-base-200 transition-all active:scale-95"
          title={`Sync Live ${viewMode === 'orders' ? 'Orders Matrix' : 'Scheduler Traces'}`}
        >
          <RefreshCw 
            className={`h-3.5 w-3.5 text-base-content/70 ${
              isGlobalLoading ? 'animate-spin text-primary' : ''
            }`} 
          />
        </button>

      </div>
    </header>
  );
}