import { motion } from 'framer-motion';
import { useScrollProgress } from '../../hooks/useScrollProgress';

/** 3px sky bar on the top edge; width follows page scroll (scaleX, no layout). */
export default function ScrollProgress() {
  const progress = useScrollProgress();
  return (
    <motion.div
      aria-hidden="true"
      className="bg-sky fixed inset-x-0 top-0 z-[60] h-[3px] origin-left"
      style={{ scaleX: progress }}
    />
  );
}
