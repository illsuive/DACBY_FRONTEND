import React, { useState } from 'react';
import { useOrderStore } from '../store/useOrderStore.js';
import { PlusCircle, X } from 'lucide-react';

export default function CreateOrderModal() {
  const { createMockOrder } = useOrderStore();
  const [formData, setFormData] = useState({
    customerName: '',
    phoneNumber: '',
    productName: '',
    amount: '',
    paymentStatus: 'PENDING'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    const success = await createMockOrder({
      ...formData,
      amount: Number(formData.amount)
    });
    
    if (success) {
      // Reset form options and close modal
      setFormData({ customerName: '', phoneNumber: '', productName: '', amount: '', paymentStatus: 'PENDING' });
      document.getElementById('create_order_modal').close();
    }
  };

  return (
    <div>
      {/* Trigger Button */}
      <button 
        className="btn btn-accent btn-sm gap-1 text-xs" 
        onClick={() => document.getElementById('create_order_modal').showModal()}
      >
        <PlusCircle className="h-4 w-4" />
        Create Mock Order
      </button>

      {/* DaisyUI Dialog Element */}
      <dialog id="create_order_modal" className="modal">
        <div className="modal-box bg-base-100 max-w-md border border-base-300 shadow-xl">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-bold text-lg text-base-content">Generate Custom Mock Order</h3>
            <form method="dialog">
              <button className="btn btn-sm btn-circle btn-ghost"><X className="h-4 w-4" /></button>
            </form>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="form-control">
              <label className="label-text font-semibold mb-1">Customer Name</label>
              <input type="text" required value={formData.customerName} onChange={(e) => setFormData({...formData, customerName: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Phone Number</label>
              <input type="text" required value={formData.phoneNumber} onChange={(e) => setFormData({...formData, phoneNumber: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Product Name</label>
              <input type="text" required value={formData.productName} onChange={(e) => setFormData({...formData, productName: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Amount ($)</label>
              <input type="number" step="0.01" required value={formData.amount} onChange={(e) => setFormData({...formData, amount: e.target.value})} className="input input-bordered w-full bg-base-200" />
            </div>

            <div className="form-control">
              <label className="label-text font-semibold mb-1">Payment Status</label>
              <select value={formData.paymentStatus} onChange={(e) => setFormData({...formData, paymentStatus: e.target.value})} className="select select-bordered w-full bg-base-200">
                <option value="PENDING">Pending</option>
                <option value="PAID">Paid</option>
              </select>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2">Submit Order to Pipeline</button>
          </form>
        </div>
      </dialog>
    </div>
  );
}