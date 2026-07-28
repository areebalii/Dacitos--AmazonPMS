import { motion } from "framer-motion";

export function FadeIn({
  children,
  delay = 0,
  direction = "up", // "up", "down", "left", "right", or "none"
  className = "",
}) {
  const getDirections = () => {
    switch (direction) {
      case "up":
        return { y: 24 };
      case "down":
        return { y: -24 };
      case "left":
        return { x: 24 };
      case "right":
        return { x: -24 };
      default:
        return {};
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...getDirections() }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{
        duration: 0.5,
        delay,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}