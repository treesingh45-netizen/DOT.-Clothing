import { Link } from "react-router-dom";
import { Product } from "@/data/products";
import { motion } from "motion/react";
import { WhatsAppButton } from "./WhatsAppButton";

export function ProductCard({ product }: { product: Product }) {
  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className="group relative flex flex-col bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden"
    >
      <Link to={`/product/${product.id}`} className="aspect-[4/5] overflow-hidden bg-gray-100 block">
        <motion.img 
          initial={{ scale: 1 }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
          src={product.images[0]} 
          alt={product.name}
          className="w-full h-full object-cover"
        />
      </Link>
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-2 text-xs font-bold tracking-widest text-teal-700 uppercase">{product.category}</div>
        <Link to={`/product/${product.id}`} className="flex-1">
          <h3 className="font-display text-lg font-bold text-gray-900 group-hover:text-teal-900 transition-colors">{product.name}</h3>
        </Link>
        <div className="mt-4 flex items-center justify-between">
          <div className="font-mono text-gray-600 font-medium">PKR {product.price.toLocaleString()}</div>
          <div className="text-right">
             <div className="text-xs text-gray-400 font-semibold space-x-1 mb-1">
               {product.sizes.slice(0, 3).map(s => <span key={s}>{s}</span>)}
               {product.sizes.length > 3 && <span>+</span>}
             </div>
             {product.colors && product.colors.length > 0 && (
               <div className="text-[10px] text-gray-500 font-medium tracking-wide">
                 {product.colors.length} COLORS
               </div>
             )}
          </div>
        </div>
        <div className="mt-6 pt-6 border-t border-gray-100">
           <WhatsAppButton 
              productName={product.name} 
              price={product.price}
              className="w-full text-xs py-2 h-auto"
           />
        </div>
      </div>
    </motion.div>
  );
}
