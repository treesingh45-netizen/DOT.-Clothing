import { useParams, Link } from "react-router-dom";
import { products } from "@/data/products";
import { motion } from "motion/react";
import { WhatsAppButton } from "@/components/WhatsAppButton";
import { useState } from "react";
import { ArrowLeft } from "lucide-react";

export function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id);
  const [selectedSize, setSelectedSize] = useState<string>("");
  const [selectedColor, setSelectedColor] = useState<string>("");

  if (!product) {
    return (
      <div className="pt-40 text-center min-h-screen">
        <h1 className="text-3xl font-bold font-display">Product not found</h1>
        <Link to="/shop" className="text-teal-700 underline mt-4 inline-block">Back to Shop</Link>
      </div>
    );
  }

  return (
    <div className="pt-24 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <Link to="/shop" className="inline-flex items-center gap-2 text-sm text-gray-500 hover:text-gray-900 mb-8 transition-colors">
         <ArrowLeft className="w-4 h-4" /> Back to Shop
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
        {/* Images */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-gray-100 rounded-3xl overflow-hidden shadow-sm border border-gray-100"
        >
           <motion.img 
             whileHover={{ scale: 1.05 }}
             transition={{ duration: 0.5 }}
             src={product.images[0]} 
             alt={product.name}
             className="w-full h-full object-cover min-h-[500px] md:min-h-[700px]"
           />
        </motion.div>

        {/* Details */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           className="flex flex-col justify-center"
        >
          <div className="text-sm font-bold tracking-widest text-teal-700 uppercase mb-4">{product.category}</div>
          <h1 className="text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight leading-none mb-6">
            {product.name}
          </h1>
          <div className="text-2xl font-mono text-gray-900 mb-8">PKR {product.price.toLocaleString()}</div>
          
          <p className="text-gray-600 leading-relaxed text-lg mb-10">
            {product.description}
          </p>

          {product.colors && product.colors.length > 0 && (
            <div className="mb-8">
              <div className="flex justify-between items-center mb-4">
                 <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-900">Select Color</h3>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`px-5 py-3 rounded-xl font-medium border transition-all ${
                      selectedColor === color 
                        ? "border-teal-900 bg-teal-50 text-teal-900 shadow-sm transform scale-105 ring-1 ring-teal-900" 
                        : "border-gray-200 hover:border-gray-400 bg-white text-gray-700"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mb-10">
            <div className="flex justify-between items-center mb-4">
               <h3 className="text-sm font-semibold uppercase tracking-widest text-gray-900">Select Size</h3>
               <button className="text-sm text-gray-400 underline">Size Guide</button>
            </div>
            <div className="grid grid-cols-4 gap-3">
              {product.sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-4 rounded-xl font-medium border transition-all ${
                    selectedSize === size 
                      ? "border-teal-900 bg-teal-900 text-white shadow-md transform scale-105" 
                      : "border-gray-200 hover:border-teal-900 bg-white text-gray-900"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-4">
             <WhatsAppButton 
                productName={product.name} 
                price={product.price}
                size={selectedSize || "[Select Size]"}
                color={selectedColor || "[Select Color]"}
                className="w-full py-4 text-base"
             />
             <p className="text-xs text-center text-gray-400 mt-4">Order will be processed directly on WhatsApp.</p>
          </div>
          
          <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col gap-4 text-sm text-gray-600">
             <div className="flex justify-between"><span>Availability:</span> <span className="font-medium text-green-600">In Stock</span></div>
             <div className="flex justify-between"><span>Delivery:</span> <span className="font-medium">2-4 Business Days</span></div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
