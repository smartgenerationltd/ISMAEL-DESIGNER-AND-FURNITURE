import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';

const TrashIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" {...props}>
    <path strokeLinecap="round" strokeLinejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.134-2.033-2.134H8.533c-1.124 0-2.033.954-2.033 2.134v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
  </svg>
);


const CartPage: React.FC = () => {
  const { cart, removeFromCart, updateQuantity, totalPrice, itemCount, clearCart } = useCart();

  const handleCheckout = () => {
    if (cart.length === 0) return;

    const adminEmail = "admin@ismaeldesigners.com"; // Your admin email
    const subject = "New Order Invoice";
    
    const invoiceBody = `
Hello Admin,

A new order has been placed. Please find the details below:

--------------------------------
INVOICE
--------------------------------
${cart.map(item => `
Product: ${item.name}
ID: ${item.id}
Quantity: ${item.quantity}
Price per item: $${item.price.toFixed(2)}
Subtotal: $${(item.price * item.quantity).toFixed(2)}
`).join('\n--------------------------------\n')}

Total Items: ${itemCount}
Order Total: $${totalPrice.toFixed(2)}

--------------------------------
    `;
    
    const mailtoLink = `mailto:${adminEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(invoiceBody.trim())}`;
    
    window.location.href = mailtoLink;
    
    alert('Thank you for your order! Your invoice has been sent to the admin.');
    
    clearCart();
  };

  return (
    <div className="container mx-auto px-6 py-16">
      <h1 className="text-4xl font-bold font-serif text-center mb-12">Your Cart</h1>
      {cart.length === 0 ? (
        <div className="text-center py-16">
          <p className="text-xl text-gray-600">Your cart is empty.</p>
          <Link to="/products" className="mt-6 inline-block bg-gray-800 text-white font-bold py-3 px-8 rounded-md hover:bg-gray-700 transition-colors">
            Continue Shopping
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <div className="lg:col-span-2">
            <ul className="divide-y divide-gray-200">
              {cart.map(item => (
                <li key={item.id} className="flex py-6">
                  <div className="h-24 w-24 flex-shrink-0 overflow-hidden rounded-md border border-gray-200">
                    <img src={item.imageUrls[0]} alt={item.name} className="h-full w-full object-cover object-center" />
                  </div>
                  <div className="ml-4 flex flex-1 flex-col">
                    <div>
                      <div className="flex justify-between text-base font-medium text-gray-900">
                        <h3 className="font-serif"><Link to={`/product/${item.id}`}>{item.name}</Link></h3>
                        <p className="ml-4">${(item.price * item.quantity).toFixed(2)}</p>
                      </div>
                      <p className="mt-1 text-sm text-gray-500">{item.category}</p>
                    </div>
                    <div className="flex flex-1 items-end justify-between text-sm">
                      <div className="flex items-center border border-gray-300 rounded-md">
                        <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-l-md">-</button>
                        <span className="px-3 py-1">{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="px-3 py-1 text-gray-600 hover:bg-gray-100 rounded-r-md">+</button>
                      </div>
                      <div className="flex">
                        <button onClick={() => removeFromCart(item.id)} type="button" className="font-medium text-red-600 hover:text-red-500 flex items-center gap-1">
                          <TrashIcon className="w-4 h-4" /> Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-1">
            <div className="border border-gray-200 rounded-lg p-6 bg-white shadow-sm">
              <h2 className="text-lg font-medium text-gray-900 font-serif">Order summary</h2>
              <div className="mt-6 space-y-4">
                <div className="flex items-center justify-between">
                  <p className="text-sm text-gray-600">Subtotal ({itemCount} items)</p>
                  <p className="text-sm font-medium text-gray-900">${totalPrice.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-between border-t border-gray-200 pt-4">
                  <p className="text-base font-medium text-gray-900">Order total</p>
                  <p className="text-base font-medium text-gray-900">${totalPrice.toFixed(2)}</p>
                </div>
              </div>
              <div className="mt-6">
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-gray-800 text-white font-bold py-3 px-4 rounded-md hover:bg-gray-700 transition-colors"
                  aria-label="Proceed to checkout"
                >
                  Checkout
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;