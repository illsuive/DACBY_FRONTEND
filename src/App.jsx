import React, { useEffect } from 'react';
import { useOrderStore } from './store/useOrderStore.js';
import Header from './components/Header';
import OrdersTable from './components/OrdersTable';
import PaginationControls from './components/PaginationControls';
import SchedulerLogsPanel from './components/SchedulerLogsPanel';
import CreateOrderModal from './components/CreateOrderModal';
import { Search } from 'lucide-react';

export default function App() {
  const {
    filters,
    viewMode,
    setStatusFilter,
    setSearchFilter,
    fetchOrders,
    fetchSchedulerLogs
  } = useOrderStore();

  // Inside src/App.jsx
  useEffect(() => {
    // 1. Initial immediate dashboard load execution call
    if (viewMode === 'orders') {
      fetchOrders();
    } else {
      fetchSchedulerLogs();
    }

    // 2. Automated background synchronization polling interval loop
    const syncInterval = setInterval(() => {
      if (viewMode === 'orders') {
        fetchOrders();
      } else {
        fetchSchedulerLogs(); // ◄ Automatically re-fetches logs every 5 seconds
      }
    }, 10000); 
    // Clean up browser execution memory when toggling screens
    return () => clearInterval(syncInterval);
  }, [viewMode, filters.status, filters.search, filters.page]);
  return (
    <div className="min-h-screen bg-base-200 text-base-content font-sans antialiased">

      {/* ─── MODULAR NAVIGATION HEADER ─── */}
      <Header />

      {/* ─── MAIN SYSTEM DASHBOARD VIEWPORT ─── */}
      <main className="max-w-7xl mx-auto p-4 md:p-6 space-y-6">

        {viewMode === 'orders' ? (
          <>
            {/* ─── INTERACTIVE SEARCH & FILTERS CONTROLS ─── */}
            <section className="card bg-base-100 shadow-sm border border-base-300 p-4">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 items-center">

                {/* Search Term Input Field */}
                <div className="relative w-full md:col-span-6 lg:col-span-7">
                  <Search className="absolute left-3.5 top-3.5 h-4 w-4 opacity-40 text-base-content" />
                  <input
                    type="text"
                    placeholder="Search by customer name, order number, or product item..."
                    value={filters.search}
                    onChange={(e) => setSearchFilter(e.target.value)}
                    className="input input-bordered w-full pl-11 pr-4 h-11 bg-base-200/50 focus:input-primary text-sm font-medium rounded-lg"
                  />
                </div>

                {/* Status Switch Matrix Dropdown */}
                <div className="flex items-center gap-3 w-full md:col-span-6 lg:col-span-5 justify-between md:justify-end">

                  {/* Create Order Trigger Button */}
                  <CreateOrderModal />

                  <select
                    value={filters.status}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="select select-bordered h-11 min-h-0 w-full md:w-48 font-semibold bg-slate-900 text-white border-slate-700 focus:border-primary focus:outline-none text-sm rounded-lg"
                  >
                    <option value="ALL" className="bg-slate-900 text-white">All Statuses</option>
                    <option value="PLACED" className="bg-slate-900 text-white">📦 Placed</option>
                    <option value="PROCESSING" className="bg-slate-900 text-white">⚙️ Processing</option>
                    <option value="READY_TO_SHIP" className="bg-slate-900 text-white">🚚 Ready to Ship</option>
                    <option value="DELIVERED" className="bg-slate-900 text-white">✅ Delivered</option>
                  </select>
                </div>

              </div>
            </section>

            {/* ─── COMPREHENSIVE CRUD DATA ENGINE GRID ─── */}
            <section className="transition-all duration-300">
              <OrdersTable />
            </section>

            {/* ─── DATA ENGINE PAGINATION FOOTER ─── */}
            <footer className="pt-2">
              <PaginationControls />
            </footer>
          </>
        ) : (
          /* ─── SYSTEM CRON LOGS TERMINAL PANEL ─── */
          <section className="transition-all duration-300">
            <SchedulerLogsPanel />
          </section>
        )}
      </main>
    </div>
  );
}