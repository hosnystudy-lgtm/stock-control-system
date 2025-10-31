
import React from 'react';

interface AddPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPayment: (method: 'Cash' | 'Card') => void;
  total: number;
}

const AddPaymentModal: React.FC<AddPaymentModalProps> = ({ isOpen, onClose, onPayment, total }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-surface rounded-lg shadow-xl p-8 w-full max-w-sm m-4">
        <h2 className="text-2xl font-bold text-text-primary mb-2 text-center">Total Due</h2>
        <p className="text-4xl font-bold text-secondary mb-8 text-center">${total.toFixed(2)}</p>
        
        <div className="space-y-4">
            <button 
                onClick={() => onPayment('Cash')} 
                className="w-full text-lg font-bold p-4 text-white bg-primary rounded-lg hover:opacity-90 transition-opacity"
            >
                Cash
            </button>
            <button 
                onClick={() => onPayment('Card')} 
                className="w-full text-lg font-bold p-4 text-white bg-purple-600 rounded-lg hover:opacity-90 transition-opacity"
            >
                Card
            </button>
        </div>

        <div className="mt-8 text-center">
            <button onClick={onClose} className="text-text-secondary hover:text-text-primary">
                Cancel
            </button>
        </div>
      </div>
    </div>
  );
};

export default AddPaymentModal;
