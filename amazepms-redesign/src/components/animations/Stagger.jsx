import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: (staggerTime = 0.1) => ({
    opacity: 1,
    transition: {
      staggerChildren: staggerTime,
    },
  }),
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] },
  },
};

export function StaggerContainer({
  children,
  stagger = 0.1,
  className = "",
}) {
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      custom={stagger}
      viewport={{ once: true }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({ children, className = "" }) {
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  );
}