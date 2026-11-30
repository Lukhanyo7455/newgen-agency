import { motion } from "framer-motion";
import { wa } from "@/lib/site";

export const WhatsAppFloat = () => (
  <motion.a
    href={wa()}
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Chat with NEWGEN DESIGNS on WhatsApp"
    data-testid="floating-whatsapp-btn"
    initial={{ opacity: 0, scale: 0.6 }}
    animate={{ opacity: 1, scale: 1 }}
    transition={{ delay: 1.5, type: "spring", stiffness: 260, damping: 20 }}
    whileHover={{ scale: 1.08 }}
    whileTap={{ scale: 0.95 }}
    className="group fixed bottom-5 right-5 z-30 flex h-14 w-14 items-center justify-center rounded-full bg-[#FF751F] text-[#1a1a1a] shadow-[0_12px_32px_-8px_rgba(36,36,36,0.55)] sm:bottom-7 sm:right-7"
  >
    <span className="absolute inset-0 rounded-full bg-[#FF751F] opacity-40 ng-ping" aria-hidden="true" />
    <svg viewBox="0 0 24 24" className="relative h-7 w-7" fill="currentColor" aria-hidden="true">
      <path d="M17.47 14.38c-.3-.15-1.75-.86-2.02-.96-.27-.1-.47-.15-.67.15-.2.3-.77.96-.94 1.16-.17.2-.35.22-.64.07-.3-.15-1.25-.46-2.38-1.47-.88-.79-1.47-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.45-.52.15-.18.2-.3.3-.5.1-.2.05-.37-.03-.52-.07-.15-.67-1.6-.92-2.2-.24-.58-.49-.5-.67-.5h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.27.49 1.7.63.71.23 1.36.2 1.88.12.57-.09 1.75-.72 2-1.41.25-.7.25-1.29.17-1.41-.07-.13-.27-.2-.57-.35zM12.04 21.5h-.01a9.43 9.43 0 01-4.8-1.32l-.35-.2-3.57.93.96-3.48-.23-.36a9.4 9.4 0 01-1.44-5.03c0-5.2 4.24-9.44 9.45-9.44a9.38 9.38 0 016.68 2.77 9.38 9.38 0 012.76 6.68c0 5.2-4.24 9.45-9.45 9.45zm8.04-17.5A11.3 11.3 0 0012.04.67C5.77.67.67 5.77.67 12.04c0 2 .52 3.96 1.52 5.68L.57 23.33l5.73-1.5a11.33 11.33 0 005.74 1.46c6.27 0 11.37-5.1 11.37-11.37 0-3.04-1.18-5.9-3.33-8.05z" />
    </svg>
    <span className="pointer-events-none absolute right-full mr-3 hidden whitespace-nowrap rounded-full bg-[#242424] px-4 py-2 text-xs font-semibold text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 sm:block">
      Chat on WhatsApp
    </span>
  </motion.a>
);
