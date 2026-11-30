import { motion } from 'framer-motion';
export default function PageTransition() {
  return (
    <motion.div
      aria-hidden="true"
      className="curtain"
      initial={{ scaleY: 1 }}
      animate={{ scaleY: 0 }}
      transition={{ duration: 0.36, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}
