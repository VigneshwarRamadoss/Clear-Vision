import { MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export default function WhatsAppFAB() {
  return (
    <div className="fixed bottom-24 md:bottom-8 right-6 z-40 group hidden md:block">
      {/* Tooltip */}
      <div className="absolute right-full mr-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
        <div className="bg-charcoal text-white font-sans font-normal text-[13px] px-3 py-2 rounded-lg whitespace-nowrap shadow-md">
          Chat with us now
          {/* Arrow */}
          <div className="absolute top-1/2 right-[-4px] -translate-y-1/2 w-0 h-0 border-y-[6px] border-y-transparent border-l-[6px] border-l-charcoal"></div>
        </div>
      </div>
      
      <a
        href="https://wa.me/917010815965?text=Hello%20ClearVision%2C%20I%20would%20like%20to%20book%20an%20eye%20consultation.%20Please%20guide%20me%20with%20the%20next%20steps."
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Us"
      >
        <motion.div 
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="w-14 h-14 bg-[#25D366] rounded-full flex justify-center items-center shadow-lg hover:shadow-xl transition-shadow"
        >
          <MessageCircle size={28} color="white" />
        </motion.div>
      </a>
    </div>
  );
}
