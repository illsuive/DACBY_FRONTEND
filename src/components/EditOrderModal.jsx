import React, { useState, useEffect } from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { Edit2, X } from 'lucide-react';

export default function EditOrderModal({ order }) {
  const { updateOrderRecord } = useOrderStore();
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    productName: '',
    amount: '',
    orderStatus: '',
    paymentStatus: ''
  });

  // Sync state data when the modal opens for a specific entry
  useEffect(() => {
    if (order) {
      setFormData({
        customerName: order.customerName,
        phoneNumber: order.phoneNumber || '',
        productName: order.productName,
        amount: order.amount,
        orderStatus: order.orderStatus,
        paymentStatus: order.paymentStatus
      });
    }
  }, [order]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await updateOrderRecord(order._id, {
      ...formData,
      amount: Number(formData.amount)
    });
    
    if (success) {
      document.getElementById(`edit_modal_${order._id}`).close();
    }
  };

  return (
    <>
      {/* Edit Trigger Icon */}
      <button 
        className="btn btn-square btn-xs btn-outline btn-info"
        onClick={() => document.getElementById(`edit_modal_${order._id}`).showModal()}
        title="Edit Full Details"
      >
        <Edit2 className="h-3 w-3" />
      </button>

      {/* Unique ID Dialog Modal */}
      <dialog id={`edit_modal_${order._id}`} className="modal">
        <div className="modal-box text-left bg-base-100 max-w-md border border-base-300 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg">Modify Order Details</h3>
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost"><X className="h-4 w-4" /></button>
            </form>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="form-control">
              <label className="label-text font-semibold mb-1">Customer Name</label>
              <input type="text" required value={formData.customerName} onChange={(e) => setFormData({...formData, customerName: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Product Name</label>
              <input type="text" required value={formData.productName} onChange={(e) => setFormData({...formData, productName: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Amount ($)</label>
              <input type="number" step="0.01" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="form-control">
                <label className="label-text font-semibold mb-1">Order Status</label>
                <select value={formData.orderStatus} onChange={(e) => setFormData({...formData, orderStatus: e.target.value})} className="select select-bordered w-full bg-base-200">
                  <option value="PLACED">Placed</option>
                  <option value="PROCESSING">Processing</option>
                  <option value="READY_TO_SHIP">Ready to Ship</option>
                  <option value="DELIVERED">Delivered</option>
                </select>
              </div>

              <div className="form-control">
                <label className="label-text font-semibold mb-1">Payment Status</label>
                <select value={formData.paymentStatus} onChange={(e) => setFormData({...formData, paymentStatus: e.target.value})} className="select select-bordered w-full bg-base-200">
                  <option value="PENDING">Pending</option>
                  <option value="PAID">Paid</option>
                </select>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2">Save Pipeline Changes</button>
          </form>
        </div>
      </dialog>
    </>
  );
}