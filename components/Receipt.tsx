// Fix: Created the Receipt component for displaying sale details.
import React from 'react';
import { Sale } from '../types';

interface ReceiptProps {
  sale: Sale;
}

const Receipt: React.FC<ReceiptProps> = ({ sale }) => {
  return (
    <div className="bg-white text-black p-4 font-mono text-sm max-w-xs mx-auto">
        <div className="text-center">
            <h2 className="text-lg font-bold">POS System Inc.</h2>
            <p>123 Your Street, City, ST 12345</p>
            <p>www.example.com</p>
            <p className="mt-2">SALE RECEIPT</p>
        </div>
        <div className="border-t border-b border-dashed border-black my-2 py-1">
            <p>Order ID: ...{sale.id.slice(-8)}</p>
            <p>Date: {new Date(sale.date).toLocaleString()}</p>
        </div>
        <div>
            {sale.items.map(item => (
                 <div key={item.productId} className="grid grid-cols-4 gap-1">
                     <p className="col-span-2">{item.name}</p>
                     <p className="text-center">{item.quantity}x</p>
                     <p className="text-right">${item.price.toFixed(2)}</p>
                 </div>
            ))}
        </div>
         <div className="border-t border-dashed border-black mt-2 pt-2">
            <div className="flex justify-between">
                <p>Subtotal</p>
                <p>${sale.total.toFixed(2)}</p>
            </div>
             <div className="flex justify-between">
                <p>Tax (0%)</p>
                <p>$0.00</p>
            </div>
             <div className="flex justify-between font-bold text-base mt-1">
                <p>TOTAL</p>
                <p>${sale.total.toFixed(2)}</p>
            </div>
        </div>
        <div className="border-t border-dashed border-black mt-2 pt-2">
            <p>Paid with: {sale.paymentMethod}</p>
        </div>
        <div className="text-center mt-4">
            <p>Thank you for your purchase!</p>
        </div>
    </div>
  );
};

export default Receipt;
