
import React from 'react';

// This is a placeholder component as its usage is not clear from the app structure.
// It can be expanded later if functionality to record payments (e.g., for suppliers) is needed.

interface RecordPaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const RecordPaymentModal: React.FC<RecordPaymentModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-gray-800 rounded-lg shadow-xl p-6 w-full max-w-md m-4">
        <h2 className="text-xl font-bold text-white mb-4">Record Payment</h2>
        <p className="text-gray-400 mb-6">This feature is not yet implemented.</p>
        <div className="flex justify-end">
          <button onClick={onClose} className="px-4 py-2 bg-gray-600 rounded hover:bg-gray-500">Close</button>
        </div>
      </div>
    </div>
  );
};

export default RecordPaymentModal;
