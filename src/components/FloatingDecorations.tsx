/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';

interface Petal {
  id: number;
  x: number;
  scale: number;
  delay: number;
  duration: number;
  rotate: number;
}

export default function FloatingDecorations() {
  const [petals, setPetals] = useState<Petal[]>([]);

  useEffect(() => {
    // Generate falling petals
    const initialPetals = Array.from({ length: 12 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      scale: Math.random() * 0.5 + 0.5,
      delay: Math.random() * 10,
      duration: Math.random() * 12 + 10,
      rotate: Math.random() * 360,
    }));
    setPetals(initialPetals);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {/* Falling Petals */}
      {petals.map((petal) => (
        <motion.div
          key={`petal-${petal.id}`}
          className="absolute w-3 h-3 rounded-br-full rounded-tl-full opacity-60"
          style={{
            left: `${petal.x}%`,
            top: '-20px',
            scale: petal.scale,
            backgroundColor: petal.id % 2 === 0 ? '#fcd5ce' : '#ffe5d9',
            boxShadow: '0 1px 3px rgba(255,180,162,0.15)',
          }}
          animate={{
            y: ['0vh', '105vh'],
            x: [`0px`, `${Math.sin(petal.id) * 40}px`, `${Math.sin(petal.id) * -30}px`],
            rotate: [petal.rotate, petal.rotate + 360],
          }}
          transition={{
            duration: petal.duration,
            repeat: Infinity,
            delay: petal.delay,
            ease: 'linear',
          }}
        />
      ))}
    </div>
  );
}
