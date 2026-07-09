/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';

export default function BottomGarden() {
  return (
    <div className="w-full relative min-h-[140px] mt-12 bg-gradient-to-t from-mac-peach/30 to-transparent pointer-events-none overflow-hidden select-none" id="bottom-garden">
      {/* Decorative floral vector elements */}
      <div className="absolute bottom-0 inset-x-0 h-[100px] flex items-end justify-center gap-0 overflow-visible">
        {/* Flower Stem 1 (Left side) */}
        <motion.div
          className="w-16 h-28 origin-bottom opacity-85"
          animate={{ rotate: [-2, 2, -2] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full text-mac-rose">
            {/* Stem */}
            <path d="M50,150 Q45,100 35,40" fill="none" stroke="currentColor" strokeWidth="3" />
            {/* Leaves */}
            <path d="M46,115 Q25,110 32,95 Q42,102 46,115" fill="currentColor" opacity="0.75" />
            <path d="M41,85 Q60,75 50,65 Q42,75 41,85" fill="currentColor" opacity="0.75" />
            {/* Main Flower petals */}
            <circle cx="35" cy="40" r="10" fill="#ffe5d9" />
            <circle cx="23" cy="35" r="11" fill="#fec5bb" opacity="0.9" />
            <circle cx="47" cy="45" r="11" fill="#fec5bb" opacity="0.9" />
            <circle cx="41" cy="28" r="11" fill="#fcd5ce" opacity="0.9" />
            <circle cx="29" cy="52" r="11" fill="#fcd5ce" opacity="0.9" />
            {/* Flower Center */}
            <circle cx="35" cy="40" r="6" fill="#c5a880" />
          </svg>
        </motion.div>

        {/* Flower Stem 2 (Center-Left) */}
        <motion.div
          className="w-20 h-32 origin-bottom opacity-90 -ml-4"
          animate={{ rotate: [1, -1, 1] }}
          transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full text-mac-coral">
            <path d="M50,150 Q55,90 60,30" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M52,120 Q75,110 65,95" fill="none" stroke="currentColor" strokeWidth="2" />
            <path d="M75,95 C75,95 72,105 65,108" fill="none" stroke="currentColor" strokeWidth="2" />
            {/* Rose petals block */}
            <path d="M60,30 C45,15 75,5 60,30" fill="#fcd5ce" />
            <circle cx="60" cy="30" r="12" fill="#ffd7ba" />
            <circle cx="54" cy="24" r="10" fill="#fec5bb" />
            <circle cx="66" cy="36" r="10" fill="#fec5bb" />
            <circle cx="60" cy="30" r="6" fill="#dfba73" />
          </svg>
        </motion.div>

        {/* Big Centerpiece Flower Emblem */}
        <motion.div
          className="w-24 h-36 origin-bottom opacity-95 mx-auto"
          animate={{ rotate: [-1, 2, -1] }}
          transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full text-mac-rose">
            <path d="M50,150 V45" fill="none" stroke="currentColor" strokeWidth="3.5" />
            {/* Big beautiful fan leaf */}
            <path d="M50,110 C20,95 15,130 50,125" fill="#ffd7ba" opacity="0.5" />
            <path d="M50,85 C80,70 85,105 50,100" fill="#ffd7ba" opacity="0.5" />
            {/* Elegant Flower Crown */}
            <g transform="translate(50,45)">
              {Array.from({ length: 6 }).map((_, i) => {
                const angle = (i * 360) / 6;
                return (
                  <circle
                    key={i}
                    cx="0"
                    cy="0"
                    r="15"
                    fill={i % 2 === 0 ? '#ffe5d9' : '#fec5bb'}
                    className="origin-center"
                    transform={`rotate(${angle}) translate(0, -12)`}
                    opacity="0.9"
                  />
                );
              })}
              <circle cx="0" cy="0" r="10" fill="#dfba73" />
              <circle cx="0" cy="0" r="6" fill="#8a6d3b" opacity="0.3" />
            </g>
          </svg>
        </motion.div>

        {/* Flower Stem 4 (Center-Right) */}
        <motion.div
          className="w-16 h-28 origin-bottom opacity-85 -mr-4"
          animate={{ rotate: [-2, 3, -2] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full text-mac-coral">
            <path d="M50,150 Q42,95 40,35" fill="none" stroke="currentColor" strokeWidth="2.5" />
            <circle cx="40" cy="35" r="11" fill="#fcd5ce" />
            <circle cx="34" cy="27" r="9" fill="#ffd7ba" opacity="0.95" />
            <circle cx="46" cy="43" r="9" fill="#ffd7ba" opacity="0.95" />
            <circle cx="40" cy="35" r="5" fill="#dfba73" />
          </svg>
        </motion.div>

        {/* Flower Stem 5 (Right side) */}
        <motion.div
          className="w-20 h-32 origin-bottom opacity-90"
          animate={{ rotate: [2, -2, 2] }}
          transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg viewBox="0 0 100 150" className="w-full h-full text-mac-rose">
            <path d="M50,150 Q60,100 70,40" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M57,110 Q80,105 73,90 Q65,97 57,110" fill="currentColor" opacity="0.75" />
            <circle cx="70" cy="40" r="12" fill="#fec5bb" />
            <circle cx="58" cy="35" r="11" fill="#ffe5d9" opacity="0.9" />
            <circle cx="82" cy="45" r="11" fill="#ffe5d9" opacity="0.9" />
            <circle cx="76" cy="28" r="11" fill="#ffd7ba" opacity="0.9" />
            <circle cx="64" cy="52" r="11" fill="#ffd7ba" opacity="0.9" />
            <circle cx="70" cy="40" r="6" fill="#c5a880" />
          </svg>
        </motion.div>
      </div>

      {/* Fluttering Butterflies overlay at the bottom */}
      <div className="absolute inset-0">
        {/* Butterfly 1 - Flying over left garden */}
        <motion.div
          className="absolute left-[15%] bottom-[50px] w-6 h-6"
          animate={{
            y: [0, -10, 5, 0],
            x: [0, 8, -5, 0],
            rotate: [-10, 15, -5, -10],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 30 30" className="w-full h-full text-mac-terracotta">
            <path d="M15,15 C8,5 2,12 15,15 C2,18 8,25 15,15 C22,5 28,12 15,15 C28,18 22,25 15,15" fill="currentColor" />
            <circle cx="15" cy="15" r="1.5" fill="#fdfbf7" />
          </svg>
        </motion.div>

        {/* Butterfly 2 - Resting on center flower */}
        <motion.div
          className="absolute left-[52%] bottom-[95px] w-5 h-5 origin-center"
          animate={{
            scaleY: [1, 0.4, 1, 0.8, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: 'easeInOut',
            repeatDelay: 2,
          }}
        >
          <svg viewBox="0 0 30 30" className="w-full h-full text-mac-dusky">
            <path d="M15,15 Q5,5 15,15 Q5,25 15,15 Q25,5 15,15 Q25,25 15,15" fill="currentColor" />
          </svg>
        </motion.div>

        {/* Butterfly 3 - Flying over right garden */}
        <motion.div
          className="absolute right-[20%] bottom-[60px] w-6 h-6"
          animate={{
            y: [0, 8, -12, 0],
            x: [0, -6, 10, 0],
            rotate: [5, -15, 10, 5],
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        >
          <svg viewBox="0 0 30 30" className="w-full h-full text-mac-terracotta">
            <path d="M15,15 C8,5 2,12 15,15 C2,18 8,25 15,15 C22,5 28,12 15,15 C28,18 22,25 15,15" fill="currentColor" />
            <circle cx="15" cy="15" r="1.5" fill="#fdfbf7" />
          </svg>
        </motion.div>
      </div>

      {/* Sweet humble footer signature block */}
      <div className="absolute bottom-2 inset-x-0 text-center z-10">
        <p className="text-[9px] font-medium tracking-widest text-mac-terracotta/40 uppercase">
          Com carinho, Isabella Macedo • 2026
        </p>
      </div>
    </div>
  );
}
