"use client";

import { motion } from "framer-motion";
import { JSX } from "react/jsx-runtime";

interface PageTransitionProps {
  children: React.ReactNode;
}

export function PageTransition({
  children,
}: PageTransitionProps): JSX.Element {
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.32, ease: "easeOut" }}
    >
      {children}
    </motion.div>
  );
}
