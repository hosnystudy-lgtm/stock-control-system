import React from 'react';
import { Sale } from '../types';
import Receipt from './Receipt';

interface ReceiptModalProps {
  isOpen: boolean;
  onClose: () => void;
  sale: Sale;
}

const ReceiptModal: React.FC<ReceiptModalProps> = ({ isOpen, onClose, sale }) => {
  if (!isOpen) return null;

  const handlePrint = () => {
    const printContents = document.getElementById('receipt-printable-area')?.innerHTML;
    const originalContents = document.body.innerHTML;
    
    if (printContents) {
      document.body.innerHTML = `
        <html>
          <head>
            <title>Print Receipt</title>
            <style>
              @media print {
                body {
                  font-family: monospace;
                }
              }
            </style>
          </head>
          <body>${printContents}</body>
        </html>
      `;
      window.print();
      document.body.innerHTML = originalContents;
      window.location.reload(); // Reload to restore scripts and event handlers
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50">
      <div className="bg-surface rounded-lg shadow-xl p-6 w-full max-w-sm m-4">
        <h2 className="text-xl font-bold text-text-primary mb-4 text-center">Sale Complete</h2>
        
        <div className="bg-white rounded-lg overflow-hidden">
            <div id="receipt-printable-area">
                <Receipt sale={sale} />
            </div>
        </div>

        <div className="mt-6 flex justify-between gap-4">
          <button onClick={onClose} className="w-full px-4 py-3 bg-border-color text-text-primary font-semibold rounded-lg hover:bg-gray-500 transition-colors">
            Close
          </button>
          <button onClick={handlePrint} className="w-full px-4 py-3 bg-primary text-white font-semibold rounded-lg hover:opacity-90 transition-opacity">
            Print Receipt
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReceiptModal;
