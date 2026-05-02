import { cn } from "@/lib/utils";
import React, { useState } from "react";
import { X } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function WhatsAppButton({ 
  productName, 
  price, 
  size = "[Select Size]",
  color = "[Select Color]",
  className,
  iconOnly = false
}: { 
  productName?: string, 
  price?: number, 
  size?: string, 
  color?: string,
  className?: string,
  iconOnly?: boolean
}) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    address: "",
    payment: "Cash on Delivery",
    notes: ""
  });

  const isProductOrder = !!(productName && price);

  const handleClick = (e: React.MouseEvent) => {
    if (isProductOrder) {
      e.preventDefault();
      setIsModalOpen(true);
    }
  };

  const handleOrder = () => {
    const finalSize = size === "[Select Size]" && formData.notes ? formData.notes : size;
    const finalColor = color === "[Select Color]" && formData.notes ? formData.notes : color;
    
    const messageParts = [
      `Hello DOT.,`,
      `\nI want to order:`,
      `\nProduct: ${productName}`,
      color !== "[Select Color]" ? `Color: ${finalColor}` : null,
      size !== "[Select Size]" ? `Size: ${finalSize}` : null,
      `Price: PKR ${price?.toLocaleString()}`,
      `\nName: ${formData.name}`,
      `Phone: ${formData.phone}`,
      `Address: ${formData.address}`,
      `Payment Method: ${formData.payment}`,
      formData.notes ? `\nNotes: ${formData.notes}` : null,
      `\nPlease confirm my order.`
    ];

    const message = messageParts.filter(Boolean).join('\n');
    const link = `https://wa.me/923343862848?text=${encodeURIComponent(message)}`;
    
    window.open(link, "_blank", "noopener,noreferrer");
    setIsModalOpen(false);
  };

  const buttonClasses = cn(
    "inline-flex items-center justify-center gap-2 bg-[#25D366] font-semibold text-white shadow-sm transition-all hover:bg-[#128C7E] hover:scale-105 active:scale-95",
    iconOnly ? "w-14 h-14 rounded-full p-0" : "px-8 py-3 rounded-md text-sm",
    className
  );

  const icon = (
    <svg xmlns="http://www.w3.org/2000/svg" width={iconOnly ? "32" : "20"} height={iconOnly ? "32" : "20"} viewBox="0 0 24 24" fill="currentColor" stroke="none">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/>
    </svg>
  );

  return (
    <>
      {isProductOrder ? (
        <button onClick={handleClick} className={buttonClasses}>
          {icon}
          {!iconOnly && <span>Order on WhatsApp</span>}
        </button>
      ) : (
        <a 
          href="https://wa.me/923343862848"
          target="_blank"
          rel="noopener noreferrer"
          className={buttonClasses}
        >
          {icon}
          {!iconOnly && <span>Message on WhatsApp</span>}
        </a>
      )}

      <AnimatePresence>
        {isModalOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-gray-900/40 backdrop-blur-sm"
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden"
            >
              <div className="px-6 py-4 flex justify-between items-center border-b border-gray-100">
                <h3 className="font-display font-bold text-lg text-gray-900">Order Details</h3>
                <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-gray-600 transition-colors">
                  <X className="w-5 h-5" />
                </button>
              </div>
              
              <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
                <div className="bg-gray-50 p-4 rounded-xl">
                  <h4 className="text-sm font-semibold text-gray-900 mb-1 leading-tight">{productName}</h4>
                  <div className="text-xs text-gray-500 font-medium">
                    <span className="text-teal-700">PKR {price?.toLocaleString()}</span>
                    {size !== "[Select Size]" && <span className="mx-2">•</span>}
                    {size !== "[Select Size]" && <span>Size: {size}</span>}
                    {color !== "[Select Color]" && <span className="mx-2">•</span>}
                    {color !== "[Select Color]" && <span>Color: {color}</span>}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-semibold tracking-wide uppercase text-gray-700 mb-1.5">Full Name *</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-900/20 focus:border-teal-900 transition-all placeholder:text-gray-300"
                      placeholder="Enter your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wide uppercase text-gray-700 mb-1.5">Phone Number *</label>
                    <input 
                      type="tel" 
                      value={formData.phone}
                      onChange={e => setFormData({...formData, phone: e.target.value})}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-900/20 focus:border-teal-900 transition-all placeholder:text-gray-300"
                      placeholder="03xx xxxxxxx"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold tracking-wide uppercase text-gray-700 mb-1.5">Delivery Address *</label>
                    <textarea 
                      value={formData.address}
                      onChange={e => setFormData({...formData, address: e.target.value})}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-900/20 focus:border-teal-900 min-h-[80px] transition-all resize-none placeholder:text-gray-300"
                      placeholder="House/Apartment, Street, Area, City"
                    />
                  </div>
                  {(size === "[Select Size]" || color === "[Select Color]") && (
                     <div>
                       <label className="block text-xs font-semibold tracking-wide uppercase text-gray-700 mb-1.5">Size & Color Notes</label>
                       <input 
                         type="text" 
                         value={formData.notes}
                         onChange={e => setFormData({...formData, notes: e.target.value})}
                         className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-900/20 focus:border-teal-900 transition-all placeholder:text-gray-300"
                         placeholder="E.g., Size M, Black Color"
                       />
                     </div>
                  )}
                  <div>
                    <label className="block text-xs font-semibold tracking-wide uppercase text-gray-700 mb-1.5">Payment Method *</label>
                    <select 
                      value={formData.payment}
                      onChange={e => setFormData({...formData, payment: e.target.value})}
                      className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-teal-900/20 focus:border-teal-900 transition-all text-gray-700"
                    >
                      <option value="Cash on Delivery">Cash on Delivery</option>
                      <option value="Bank Transfer">Bank Transfer</option>
                      <option value="Credit / Debit Card">Credit / Debit Card</option>
                    </select>
                  </div>
                </div>
              </div>
              
              <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2.5 text-sm font-semibold text-gray-600 hover:text-gray-900 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleOrder}
                  disabled={!formData.name || !formData.phone || !formData.address}
                  className="px-6 py-2.5 bg-[#25D366] text-white text-sm font-semibold rounded-xl hover:bg-[#128C7E] transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 shadow-sm"
                >
                  {icon}
                  Send via WhatsApp
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
