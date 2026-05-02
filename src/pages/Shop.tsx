import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { motion } from "motion/react";
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";

export function Shop() {
  const [searchParams] = useSearchParams();
  const deptParam = searchParams.get("dept");
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    setFilter("All");
  }, [deptParam]);
  
  const departmentProducts = useMemo(() => {
    if (!deptParam) return products;
    return products.filter(p => p.department === deptParam);
  }, [deptParam]);

  const categories = useMemo(() => {
    return ["All", ...new Set(departmentProducts.map(p => p.category))];
  }, [departmentProducts]);
  
  const filteredProducts = useMemo(() => {
    return filter === "All" 
      ? departmentProducts 
      : departmentProducts.filter(p => p.category === filter);
  }, [filter, departmentProducts]);

  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-16 gap-8">
         <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
         >
           <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-gray-900 mb-4">
              {deptParam ? `Shop ${deptParam}` : "Shop All"}
           </h1>
           <p className="text-gray-500 max-w-md">Browse our complete collection of premium essentials.</p>
         </motion.div>

         <div className="flex flex-wrap gap-2">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === cat 
                    ? "bg-[#0B2F2F] text-white" 
                    : "bg-white border border-gray-200 text-gray-600 hover:border-gray-400"
                }`}
              >
                {cat}
              </button>
            ))}
         </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
        {filteredProducts.map((product, i) => (
           <motion.div
             key={product.id}
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: i * 0.05 }}
           >
             <ProductCard product={product} />
           </motion.div>
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
         <div className="py-20 text-center text-gray-500">
           No products found in this category.
         </div>
      )}
    </div>
  );
}
