import React from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import EditOrderModal from './EditOrderModal';
import { ShoppingBag, AlertTriangle, Trash2 } from 'lucide-react';

export default function OrdersTable() {
  const { items: orders, loading, error, fetchOrders, updateOrderRecord, deleteOrderRecord } = useOrderStore();

  if (error) return (
    <div className="alert alert-error shadow-sm justify-between">
      <div className="flex items-center gap-2">
        <AlertTriangle className="h-5 w-5" />
        <span>{error}</span>
      </div>
      <button onClick={fetchOrders} className="btn btn-sm btn-ghost border-white">Retry</button>
    </div>
  );

  if (loading) return (
    <div className="space-y-3 bg-base-100 p-6 rounded-xl border border-base-300 shadow-sm">
      <div className="skeleton h-8 w-full"></div>
      <div className="skeleton h-12 w-full"></div>
    </div>
  );

  if (orders.length === 0) return (
    <div className="card bg-base-100 border border-dashed border-base-300 p-12 text-center items-center space-y-2">
      <ShoppingBag className="h-12 w-12 opacity-20" />
      <h3 className="text-lg font-bold">No Active Data Records</h3>
    </div>
  );

  // Status progression lifecycle map
  const nextStatusMap = {
    'PLACED': 'PROCESSING',
    'PROCESSING': 'READY_TO_SHIP',
    'READY_TO_SHIP': 'DELIVERED'
  };

  return (
    <div className="card bg-base-100 shadow-sm border border-base-300 overflow-hidden w-full">
      <div className="overflow-x-auto w-full">
        <table className="table table-zebra w-full table-auto sm:table-fixed md:table-auto">
          <thead>
            <tr className="bg-base-200 text-xs md:text-sm">
              <th className="w-16 md:w-24">ID</th>
              <th>Customer</th>
              <th className="hidden lg:table-cell">Phone</th>
              <th className="hidden sm:table-cell">Product</th>
              <th>Amount</th>
              <th>Status</th>
              <th className="hidden md:table-cell">Payment</th>
              <th className="text-center w-28 md:w-32">Actions</th>
            </tr>
          </thead>
          <tbody>
            {orders.map((order) => (
              <tr key={order._id} className="hover text-xs md:text-sm">
                
                {/* ID Column clipped safely */}
                <td className="font-mono text-[11px] opacity-70 select-all">
                  {order._id.substring(order._id.length - 4)}
                </td>
                
                {/* Flex layout cells handling fluid responsive wrapping constraints */}
                <td className="font-bold max-w-22.5 md:max-w-30 truncate">{order.customerName}</td>
                <td className="hidden lg:table-cell opacity-80">{order.phoneNumber || 'N/A'}</td>
                <td className="hidden sm:table-cell max-w-30 truncate">{order.productName}</td>
                <td className="font-extrabold text-success">${order.amount.toFixed(2)}</td>
                
                <td>
                  <span className={`badge badge-sm md:badge-md font-bold ${
                    order.orderStatus === 'PLACED' ? 'badge-info' : 
                    order.orderStatus === 'PROCESSING' ? 'badge-warning' : 
                    order.orderStatus === 'READY_TO_SHIP' ? 'badge-primary' : 'badge-success'
                  }`}>
                    {order.orderStatus}
                  </span>
                </td>
                
                <td className={`hidden md:table-cell font-bold ${order.paymentStatus === 'PAID' ? 'text-success' : 'text-warning'}`}>
                  {order.paymentStatus}
                </td>
                
                {/* ─── COMPACT ACTIONS ENGINE CELL ─── */}
                <td className="text-center">
                  <div className="flex gap-1 md:gap-1.5 justify-center items-center">
                    
                    {/* Fast Upgrade Button */}
                    {order.orderStatus !== 'DELIVERED' ? (
                      <button 
                        onClick={() => {
                          if (confirm('Advance this order to the next status?')) {
                            updateOrderRecord(order._id, { orderStatus: nextStatusMap[order.orderStatus] });
                          }
                        }}
                        className="btn btn-square btn-xs btn-success text-white rounded-md shadow-sm"
                        title={`Advance to ${nextStatusMap[order.orderStatus]}`}
                      >
                        <span className="text-[10px] font-black">➔</span>
                      </button>
                    ) : (
                      <div className="w-6 h-6 hidden sm:block" /> /* Layout spacer */
                    )}

                    {/* Full Detailed Edit Form Modal */}
                    <EditOrderModal order={order} />

                    {/* Hard Drop Delete Button */}
                    <button 
                      onClick={() => { if(confirm('Permanently delete this order from production grid?')) deleteOrderRecord(order._id) }}
                      className="btn btn-square btn-xs btn-outline btn-error rounded-md"
                      title="Delete Record"
                    >
                      <Trash2 className="h-3 w-3" />
                    </button>
                    
                  </div>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}