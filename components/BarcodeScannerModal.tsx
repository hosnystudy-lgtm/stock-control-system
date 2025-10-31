import React, { useRef, useEffect } from 'react';
import BarcodeIcon from './icons/BarcodeIcon';

interface BarcodeScannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onScan: (barcode: string) => void;
}

const BarcodeScannerModal: React.FC<BarcodeScannerModalProps> = ({ isOpen, onClose, onScan }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      // Focus the input when the modal opens
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      const barcode = e.currentTarget.value;
      if (barcode) {
        onScan(barcode);
        e.currentTarget.value = ''; // Clear for next scan
      }
    }
  };
  
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex justify-center items-center z-50" onClick={onClose}>
      <div className="bg-surface rounded-lg shadow-xl p-8 w-full max-w-md m-4 flex flex-col items-center" onClick={(e) => e.stopPropagation()}>
        <BarcodeIcon className="w-16 h-16 text-primary mb-4" />
        <h2 className="text-2xl font-bold text-text-primary mb-2">Barcode Scanner</h2>
        <p className="text-text-secondary mb-6">Scan a product to add it to the sale.</p>
        
        <input
          ref={inputRef}
          type="text"
          placeholder="Waiting for scan..."
          onKeyDown={handleKeyDown}
          className="w-full p-3 bg-background border border-border-color rounded-lg text-text-primary text-center text-lg focus:outline-none focus:ring-2 focus:ring-primary"
        />

        <button onClick={onClose} className="mt-6 text-text-secondary hover:text-text-primary text-sm">
            Close
        </button>
      </div>
    </div>
  );
};

export default BarcodeScannerModal;
