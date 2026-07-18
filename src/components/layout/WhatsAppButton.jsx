import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function WhatsAppButton() {
  return (
    <motion.a
      href="https://wa.me/917510795349"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Order on WhatsApp"
      className="fixed bottom-24 right-5 z-40 lg:bottom-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lift"
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      animate={{ y: [0, -6, 0] }}
      transition={{ y: { duration: 3, repeat: Infinity, ease: 'easeInOut' } }}
    >
      <MessageCircle size={26} className="text-white" fill="white" />
    </motion.a>
  );
}
