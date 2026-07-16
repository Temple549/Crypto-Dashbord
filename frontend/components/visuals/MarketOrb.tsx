"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { FiBarChart2 } from "react-icons/fi";
import styles from "./MarketOrb.module.css";
import { JSX } from "react/jsx-runtime";

export function MarketOrb(): JSX.Element {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const springRotateX = useSpring(rotateX, {
    stiffness: 130,
    damping: 18,
    mass: 0.6,
  });

  const springRotateY = useSpring(rotateY, {
    stiffness: 130,
    damping: 18,
    mass: 0.6,
  });

  const outerRotate = useTransform(springRotateY, (value) => value * 0.7);
  const innerRotate = useTransform(springRotateX, (value) => value * -0.8);

  function handlePointerMove(
    event: React.PointerEvent<HTMLDivElement>,
  ): void {
    const bounds = event.currentTarget.getBoundingClientRect();
    const relativeX = (event.clientX - bounds.left) / bounds.width;
    const relativeY = (event.clientY - bounds.top) / bounds.height;

    rotateY.set((relativeX - 0.5) * 18);
    rotateX.set((relativeY - 0.5) * -18);
  }

  function resetPointer(): void {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      className={styles.scene}
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      style={{
        perspective: 900,
      }}
    >
      <motion.div
        className={styles.orbitOuter}
        style={{ rotate: outerRotate }}
      />
      <motion.div
        className={styles.orbitInner}
        style={{ rotate: innerRotate }}
      />

      <motion.div
        className={styles.core}
        animate={{
          y: [0, -8, 0],
          scale: [1, 1.025, 1],
        }}
        transition={{
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          rotateX: springRotateX,
          rotateY: springRotateY,
        }}
      >
        <FiBarChart2 aria-hidden="true" />
        <span>MARKETS</span>
      </motion.div>

      <span className={`${styles.particle} ${styles.particleOne}`} />
      <span className={`${styles.particle} ${styles.particleTwo}`} />
      <span className={`${styles.particle} ${styles.particleThree}`} />
    </motion.div>
  );
}
