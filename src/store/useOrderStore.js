import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import axios from 'axios';

const API_BASE = import.meta.env.VITE_VITE_API_KEY

export const useOrderStore = create(
    persist(
        (set, get) => ({
            items: [],
            logs: [],
            pagination: { totalPages: 1, currentPage: 1 },
            loading: false,
            logsLoading: false,
            error: null,
            logsError: null,
            viewMode: 'orders', // 'orders' or 'logs'
            filters: {
                status: 'ALL',
                search: '',
                page: 1,
            },

            // Navigation Actions
            setViewMode: (viewMode) => set({ viewMode }),

            // Sync Filter Dispatch Actions
            setStatusFilter: (status) =>
                set((state) => ({ filters: { ...state.filters, status, page: 1 } })),

            setSearchFilter: (search) =>
                set((state) => ({ filters: { ...state.filters, search, page: 1 } })),

            setPageFilter: (page) =>
                set((state) => ({ filters: { ...state.filters, page } })),

            // Create orders (FIXED: Swapped hardcoded URL string out for template literal API_BASE)
            createMockOrder: async (orderData) => {
                set({ loading: true, error: null });
                try {
                    const response = await axios.post(`${API_BASE}/orders`, {
                        ...orderData,
                        // Generate a rapid unique key on submission to prevent double-submits
                        idempotencyKey: `mock_key_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
                    });

                    if (response.data.success) {
                        // Re-fetch the orders table instantly to show the new addition
                        get().fetchOrders();
                        return true;
                    }
                } catch (err) {
                    set({ error: err.response?.data?.message || 'Failed to submit new mockup order entry.' });
                    return false;
                } finally {
                    set({ loading: false });
                }
            },

            // Action: Update an Order
            updateOrderRecord: async (id, updatedFields) => {
                set({ loading: true, error: null });
                try {
                    const response = await axios.put(`${API_BASE}/orders/${id}`, updatedFields);
                    if (response.data.success) {
                        get().fetchOrders(); // Refresh table view instantly
                        return true;
                    }
                } catch (err) {
                    set({ error: err.response?.data?.message || 'Failed to modify order record.' });
                    return false;
                } finally {
                    set({ loading: false });
                }
            },

            // Action: Delete an Order
            deleteOrderRecord: async (id) => {
                set({ loading: true, error: null });
                try {
                    const response = await axios.delete(`${API_BASE}/orders/${id}`);
                    if (response.data.success) {
                        get().fetchOrders(); // Refresh table view instantly
                        return true;
                    }
                } catch (err) {
                    set({ error: err.response?.data?.message || 'Failed to remove order record.' });
                    return false;
                } finally {
                    set({ loading: false });
                }
            },

            // Async Action: Fetch Paginated Orders
            fetchOrders: async () => {
                set({ loading: true, error: null });
                try {
                    const { status, search, page } = get().filters;
                    const response = await axios.get(`${API_BASE}/orders`, {
                        params: { status, search, page, limit: 10 }
                    });
                    if (response.data.success) {
                        set({ items: response.data.data, pagination: response.data.pagination });
                    }
                } catch (err) {
                    set({ error: err.response?.data?.message || 'Failed to sync with orders engine.' });
                } finally {
                    set({ loading: false });
                }
            },

            // Async Action: Fetch Scheduler Execution Logs (FIXED: Aligned string paths safely)
            fetchSchedulerLogs: async () => {
                set({ logsLoading: true, logsError: null });
                try {
                    const targetUrl = API_BASE.endsWith('/scheduler')
                        ? `${API_BASE}/logs`
                        : `${API_BASE}/scheduler/logs`;

                    const response = await axios.get(targetUrl);

                    if (response.data.success) {
                        set({ logs: response.data.data });
                    }
                } catch (err) {
                    // Capture the explicit backend message if it exists
                    set({ logsError: err.response?.data?.message || 'Failed to sync execution histories.' });
                } finally {
                    set({ logsLoading: false });
                }
            }
        }),
        {
            name: 'orderops-dashboard-preferences',
            storage: createJSONStorage(() => localStorage),
            partialize: (state) => ({ filters: state.filters, viewMode: state.viewMode }), // Only persist interface state choices
        }
    )
);