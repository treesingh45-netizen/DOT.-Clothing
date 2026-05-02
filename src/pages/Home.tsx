import { motion, useMotionValue, useSpring, useTransform } from "motion/react";
import { useEffect } from "react";
import { Link } from "react-router-dom";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { Star, ChevronRight } from "lucide-react";

function HeroSection() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 100 };
  const springX = useSpring(mouseX, springConfig);
  const springY = useSpring(mouseY, springConfig);

  const x1 = useTransform(springX, [-0.5, 0.5], [-30, 30]);
  const y1 = useTransform(springY, [-0.5, 0.5], [-30, 30]);
  
  const x2 = useTransform(springX, [-0.5, 0.5], [40, -40]);
  const y2 = useTransform(springY, [-0.5, 0.5], [40, -40]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      mouseX.set(x);
      mouseY.set(y);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#0B2F2F] mt-16 md:mt-20">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
         <img 
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=1920&auto=format&fit=crop" 
            alt="Clothing Store" 
            className="w-full h-full object-cover opacity-30"
         />
         <div className="absolute inset-0 bg-gradient-to-t from-[#0B2F2F] via-[#0B2F2F]/80 to-transparent"></div>
      </div>
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0 bg-[#0B2F2F]/40" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-500/20 rounded-full blur-3xl opacity-50 mix-blend-screen" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gray-500/20 rounded-full blur-3xl opacity-50 mix-blend-screen" />

      {/* 3D Floating Elements */}
      <motion.div 
        style={{ x: x1, y: y1 }}
        className="absolute w-64 h-80 z-10 hidden md:block opacity-90"
        initial={{ left: "10%", top: "20%", rotate: -15 }}
        animate={{ 
          y: [-10, 10, -10],
          rotate: [-15, -12, -15] 
        }}
        transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}
      >
        <img 
          src="https://images.unsplash.com/photo-1618354691373-d851c5c3a990?q=80&w=400&fit=crop" 
          alt="T-Shirt" 
          className="w-full h-full object-cover rounded-3xl shadow-2xl shadow-black/50"
        />
      </motion.div>

      <motion.div 
        style={{ x: x2, y: y2 }}
        className="absolute w-56 h-72 z-10 hidden md:block opacity-90"
        initial={{ right: "12%", bottom: "20%", rotate: 10 }}
        animate={{ 
          y: [10, -10, 10],
          rotate: [10, 8, 10]
        }}
        transition={{ repeat: Infinity, duration: 7, ease: "easeInOut", delay: 1 }}
      >
        <img 
          src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&fit=crop" 
          alt="T-shirt" 
          className="w-full h-full object-cover rounded-3xl shadow-2xl shadow-black/50"
        />
      </motion.div>

      <div className="relative z-20 max-w-4xl mx-auto px-6 text-center">
        <motion.div
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="text-xs font-bold tracking-[0.2em] text-teal-200 uppercase mb-6 inline-block px-4 py-1.5 border border-teal-500/30 rounded-full bg-teal-900/50 backdrop-blur-sm">
             Premium Clothing Brand
           </div>
           <h1 className="text-6xl md:text-8xl font-display font-bold text-white tracking-tighter leading-[0.9] mb-8">
             Define Your Style <br className="hidden md:block"/> with DOT.
           </h1>
           <p className="text-lg text-gray-300 max-w-xl mx-auto mb-10 font-medium">
             Minimal aesthetic, maximum impact. Discover premium fashion crafted for the modern wardrobe.
           </p>
           
           <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link 
                to="/shop" 
                className="w-full sm:w-auto px-8 py-4 bg-teal-600 text-white rounded-full font-semibold hover:bg-teal-500 transition-all hover:scale-105 active:scale-95 shadow-xl shadow-teal-900/40"
              >
                Shop Now
              </Link>
              <Link 
                to="/categories" 
                className="w-full sm:w-auto px-8 py-4 bg-transparent text-white rounded-full font-semibold border border-gray-400 hover:border-white transition-all backdrop-blur-sm bg-white/5"
              >
                View Collection
              </Link>
           </div>
        </motion.div>
      </div>
    </div>
  );
}

export function Home() {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="bg-[#FAFAFA]">
      <HeroSection />

      {/* Featured Products */}
      <section className="py-32 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-4xl md:text-5xl font-display font-bold text-gray-900 tracking-tight">New Arrivals</h2>
            <p className="text-gray-500 mt-4 max-w-md">Our latest premium pieces designed to elevate your everyday style.</p>
          </div>
          <Link to="/shop" className="group flex items-center gap-2 text-sm font-semibold uppercase tracking-widest text-teal-800">
            View All <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredProducts.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
            >
              <ProductCard product={product} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* Brand Statement Split */}
      <section className="bg-[#0B2F2F] text-white">
        <div className="grid grid-cols-1 lg:grid-cols-2 min-h-[600px]">
          <div className="p-12 md:p-24 flex flex-col justify-center">
            <h2 className="text-5xl md:text-7xl font-display font-bold leading-none mb-8 tracking-tighter">Wear the Statement.</h2>
            <p className="text-gray-300 text-lg max-w-lg leading-relaxed mb-10">
              We believe in simple, bold, and modern fashion. DOT. stands for quality materials, precise tailoring, and an unapologetic minimalist style. Based in Karachi, worn everywhere.
            </p>
            <Link to="/contact" className="self-start relative group inline-flex max-w-max pb-1">
               <span className="font-semibold uppercase tracking-widest text-sm">Find Our Store</span>
               <span className="absolute bottom-0 left-0 w-full h-[1px] bg-white transform origin-left transition-transform duration-300"></span>
            </Link>
          </div>
          <div className="relative min-h-[400px]">
            <img 
              src="https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1200&fit=crop" 
              alt="Brand Statement" 
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-teal-900/20 mix-blend-overlay"></div>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-32 px-6 max-w-7xl mx-auto text-center">
        <h2 className="text-4xl font-display font-bold tracking-tight mb-16 text-gray-900">Loved by Customers</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { name: "Ali R.", text: "The hoodie is insanely comfortable and the fit is perfect. Exactly the minimal style I was looking for." },
            { name: "Zainab M.", text: "Quality is top-notch. Ordered via WhatsApp and got it delivered within two days in Karachi." },
            { name: "Fahad S.", text: "Best basic tees I own. The material feels very premium and holds up great after washing." }
          ].map((review, i) => (
             <motion.div 
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="bg-white p-10 rounded-3xl shadow-sm border border-gray-100"
             >
               <div className="flex justify-center gap-1 mb-6 text-yellow-500">
                 {[1,2,3,4,5].map(s => <Star key={s} fill="currentColor" className="w-5 h-5" />)}
               </div>
               <p className="text-gray-600 mb-6 italic">"{review.text}"</p>
               <div className="font-semibold text-gray-900 tracking-wide uppercase text-sm">{review.name}</div>
             </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
