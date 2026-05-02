import { motion } from "motion/react";
import { Mail, Phone, MapPin } from "lucide-react";
import { WhatsAppButton } from "@/components/WhatsAppButton";

export function Contact() {
  return (
    <div className="pt-32 pb-24 px-6 max-w-7xl mx-auto min-h-screen">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center max-w-2xl mx-auto mb-20"
      >
        <h1 className="text-5xl md:text-6xl font-display font-bold tracking-tight text-gray-900 mb-6">Contact Us</h1>
        <p className="text-gray-500 text-lg">We're here to help. Reach out to us for any queries about our products, your orders, or just to say hello.</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
        {/* Contact Info */}
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col gap-10"
        >
           <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-teal-50 text-teal-900 rounded-full flex justify-center items-center shrink-0">
                 <Phone className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-1">Phone / WhatsApp</h3>
                <p className="text-gray-600 mb-4">Chat with us directly. We usually reply within minutes.</p>
                <WhatsAppButton className="px-6 py-2" />
                <p className="mt-4 font-mono">0334 3862848</p>
              </div>
           </div>

           <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-teal-50 text-teal-900 rounded-full flex justify-center items-center shrink-0">
                 <Mail className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-1">Email</h3>
                <p className="text-gray-600 mb-2">Drop us a line anytime.</p>
                <a href="mailto:dot101023@gmail.com" className="font-medium hover:text-teal-900 transition-colors">dot101023@gmail.com</a>
              </div>
           </div>

           <div className="flex gap-6 items-start">
              <div className="w-12 h-12 bg-teal-50 text-teal-900 rounded-full flex justify-center items-center shrink-0">
                 <MapPin className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 text-lg mb-1">Store Location</h3>
                <p className="text-gray-600 leading-relaxed max-w-sm">
                  G-13, AQ Supermarket<br/>
                  Opposite Imtiaz Mega Mall<br/>
                  Bahria Town Karachi
                </p>
              </div>
           </div>
        </motion.div>

        {/* Map Placeholder or Form */}
        <motion.div 
           initial={{ opacity: 0, x: 20 }}
           animate={{ opacity: 1, x: 0 }}
           transition={{ delay: 0.2 }}
           className="bg-gray-100 rounded-3xl overflow-hidden shadow-sm h-[400px] lg:h-auto min-h-[400px] relative"
        >
          {/* We embed a generic Google Maps iframe pointed at Bahria Town Karachi as requested */}
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115743.08581729352!2d67.24151786523955!3d25.0487373809228!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb34cc4210d7a0b%3A0xea5fdfde07af1d12!2sBahria%20Town%20Karachi%2C%20Karachi%2C%20Karachi%20City%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1714652230006!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            allowFullScreen={false} 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 grayscale contrast-125 opacity-80"
          ></iframe>
        </motion.div>
      </div>
    </div>
  );
}
