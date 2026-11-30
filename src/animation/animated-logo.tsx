import { AnimatePresence, Variants, motion } from "framer-motion";

export default function AnimatedLogo() {
  const iconVariant: Variants = {
    hidden: {
      pathLength: 0,
    },
    visible: {
      pathLength: 1,
    },
  };

  return (
    <AnimatePresence>
      <motion.svg
        viewBox="0 0 480 450"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full"
      >
        <motion.path
          d="M 170 110 L 250 290 L 90 290 Z"
          stroke="#9C0C27"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          variants={iconVariant}
          initial="hidden"
          animate="visible"
          transition={{
            default: { duration: 2.5, ease: "easeInOut" },
          }}
        />
        <motion.path
          d="M 195 45 L 295 45 L 455 410 L 355 410 Z"
          stroke="#9C0C27"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          variants={iconVariant}
          initial="hidden"
          animate="visible"
          transition={{
            default: { duration: 2.5, ease: "easeInOut" },
          }}
        />
        <motion.path
          d="M 25 345 L 300 345 L 329 410 L 54 410 Z"
          stroke="#9C0C27"
          strokeWidth="20"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
          variants={iconVariant}
          initial="hidden"
          animate="visible"
          transition={{
            default: { duration: 2.5, ease: "easeInOut" },
          }}
        />
      </motion.svg>
    </AnimatePresence>
  );
}
