"use client";

import React from "react";

export type SpeakerId = "stella" | "linabell" | "carson" | "jane" | "narrator";

/**
 * Storybook-styled illustrated SVG portrait of StellaLou (星黛露)
 */
export function StellaPortrait({ mood = "happy", className = "w-28 h-28" }: { mood?: "happy" | "worried" | "excited"; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-label="星黛露 StellaLou">
      <defs>
        <radialGradient id="stellaAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#d8b4fe" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#a78bfa" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="stellaFur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e5d1ff" />
          <stop offset="100%" stopColor="#caa7f8" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="88" r="68" fill="url(#stellaAura)" />
      {/* Tall floppy ears */}
      <g transform="rotate(-10 62 56)">
        <ellipse cx="62" cy="36" rx="11" ry="34" fill="url(#stellaFur)" stroke="#8b5cf6" strokeWidth="1.6" />
        <ellipse cx="62" cy="38" rx="6" ry="24" fill="#f5d0fe" opacity="0.85" />
      </g>
      <g transform="rotate(14 98 56)">
        <ellipse cx="98" cy="36" rx="11" ry="34" fill="url(#stellaFur)" stroke="#8b5cf6" strokeWidth="1.6" />
        <ellipse cx="98" cy="38" rx="6" ry="24" fill="#f5d0fe" opacity="0.85" />
      </g>
      {/* Mint flower headband & star */}
      <g transform="translate(88, 54) rotate(12)">
        <circle cx="-6" cy="0" r="5" fill="#99f6e4" />
        <circle cx="6" cy="0" r="5" fill="#99f6e4" />
        <circle cx="0" cy="-5" r="5" fill="#a7f3d0" />
        <circle cx="0" cy="5" r="5" fill="#a7f3d0" />
        <circle cx="0" cy="0" r="3.4" fill="#fde68a" />
      </g>
      {/* Shoulders / ballet tulle collar */}
      <path d="M46,136 Q80,114 114,136 L120,148 Q80,154 40,148 Z" fill="#a7f3d0" opacity="0.9" stroke="#5eead4" strokeWidth="1.2" />
      {/* Head */}
      <ellipse cx="80" cy="92" rx="34" ry="30" fill="url(#stellaFur)" stroke="#8b5cf6" strokeWidth="1.6" />
      {/* Cream muzzle */}
      <ellipse cx="80" cy="101" rx="17" ry="12" fill="#faf5ff" />
      {/* Rosy cheeks */}
      <ellipse cx="56" cy="98" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      <ellipse cx="104" cy="98" rx="6" ry="3.5" fill="#f9a8d4" opacity="0.65" />
      {/* Eyes */}
      {mood === "excited" ? (
        <>
          <path d="M61,88 Q66,81 71,88" fill="none" stroke="#312e81" strokeWidth="2.4" strokeLinecap="round" />
          <path d="M89,88 Q94,81 99,88" fill="none" stroke="#312e81" strokeWidth="2.4" strokeLinecap="round" />
        </>
      ) : (
        <>
          <ellipse cx="66" cy="87" rx="4.2" ry={mood === "worried" ? 4.8 : 5.4} fill="#1e1b4b" />
          <ellipse cx="94" cy="87" rx="4.2" ry={mood === "worried" ? 4.8 : 5.4} fill="#1e1b4b" />
          <circle cx="64.5" cy="85" r="1.6" fill="#ffffff" />
          <circle cx="92.5" cy="85" r="1.6" fill="#ffffff" />
          {mood === "worried" && (
            <>
              <path d="M58,79 L68,81" stroke="#6d28d9" strokeWidth="1.6" strokeLinecap="round" />
              <path d="M102,79 L92,81" stroke="#6d28d9" strokeWidth="1.6" strokeLinecap="round" />
            </>
          )}
        </>
      )}
      {/* Cute nose & mouth */}
      <ellipse cx="80" cy="97" rx="3.2" ry="2.2" fill="#f472b6" />
      {mood === "worried" ? (
        <path d="M75,104 Q80,101 85,104" fill="none" stroke="#4c1d95" strokeWidth="1.6" strokeLinecap="round" />
      ) : (
        <path d="M74,102 Q80,107 86,102" fill="none" stroke="#4c1d95" strokeWidth="1.7" strokeLinecap="round" />
      )}
      {/* Floating stars */}
      <text x="26" y="66" fontSize="12" fill="#fde68a" className="animate-twinkle">✦</text>
      <text x="124" y="76" fontSize="10" fill="#a5f3fc" className="animate-twinkle">✦</text>
    </svg>
  );
}

/**
 * Storybook-styled illustrated SVG portrait of LinaBell (玲娜贝儿)
 */
export function LinaBellPortrait({ mood = "playful", className = "w-28 h-28" }: { mood?: "playful" | "smug" | "surprised"; className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-label="玲娜贝儿 LinaBell">
      <defs>
        <radialGradient id="linaAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fda4af" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fb7185" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="linaFur" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#ffd1dc" />
          <stop offset="100%" stopColor="#f9a8ba" />
        </linearGradient>
      </defs>
      <circle cx="80" cy="88" r="68" fill="url(#linaAura)" />
      {/* Fluffy fox tail peeking on right */}
      <path d="M110,138 Q144,122 140,94 Q134,82 118,96 Q112,118 106,134 Z" fill="url(#linaFur)" stroke="#e11d48" strokeWidth="1.4" />
      <path d="M138,94 Q141,85 130,89 Q124,96 130,101 Z" fill="#fff1f2" />
      {/* Big fox ears */}
      <polygon points="44,78 34,30 68,58" fill="url(#linaFur)" stroke="#e11d48" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="46,68 41,41 61,58" fill="#fff1f2" />
      <polygon points="116,78 126,30 92,58" fill="url(#linaFur)" stroke="#e11d48" strokeWidth="1.6" strokeLinejoin="round" />
      <polygon points="114,68 119,41 99,58" fill="#fff1f2" />
      {/* Orchid flower beside ear */}
      <g transform="translate(106, 54) rotate(18)">
        <ellipse cx="-5" cy="0" rx="5.5" ry="3.5" fill="#f0abfc" />
        <ellipse cx="5" cy="0" rx="5.5" ry="3.5" fill="#f0abfc" />
        <ellipse cx="0" cy="-5" rx="3.5" ry="5.5" fill="#e879f9" />
        <circle cx="0" cy="0" r="2.8" fill="#fef08a" />
      </g>
      {/* Head */}
      <path d="M42,90 Q44,58 80,58 Q116,58 118,90 Q118,118 80,122 Q42,118 42,90 Z" fill="url(#linaFur)" stroke="#e11d48" strokeWidth="1.6" />
      {/* White fox cheek fluff */}
      <path d="M44,96 Q62,88 80,98 Q98,88 116,96 Q112,120 80,122 Q48,120 44,96 Z" fill="#fff5f7" />
      {/* Rosy cheeks */}
      <ellipse cx="56" cy="99" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.45" />
      <ellipse cx="104" cy="99" rx="5.5" ry="3.2" fill="#fb7185" opacity="0.45" />
      {/* Teal-emerald eyes */}
      <ellipse cx="66" cy="87" rx="4.4" ry="5.4" fill="#0f766e" />
      <ellipse cx="94" cy="87" rx="4.4" ry="5.4" fill="#0f766e" />
      <circle cx="64.5" cy="85" r="1.7" fill="#ffffff" />
      <circle cx="92.5" cy="85" r="1.7" fill="#ffffff" />
      {mood === "smug" && (
        <>
          <path d="M58,80 Q66,77 72,81" fill="none" stroke="#9f1239" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M88,81 Q94,77 102,80" fill="none" stroke="#9f1239" strokeWidth="1.6" strokeLinecap="round" />
        </>
      )}
      {/* Fox nose & mischievous smile */}
      <polygon points="77,97 83,97 80,101" fill="#be123c" />
      {mood === "surprised" ? (
        <circle cx="80" cy="107" r="3" fill="#be123c" />
      ) : (
        <path d="M74,104 Q80,109 86,103" fill="none" stroke="#881337" strokeWidth="1.7" strokeLinecap="round" />
      )}
      {/* Detective magnifying glass */}
      <g transform="translate(34, 118) rotate(-25)">
        <circle cx="0" cy="0" r="10" fill="#ccfbf1" fillOpacity="0.45" stroke="#d97706" strokeWidth="2.5" />
        <line x1="0" y1="10" x2="0" y2="24" stroke="#92400e" strokeWidth="3.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/**
 * Carson (男主 K) Portrait
 */
export function CarsonPortrait({ className = "w-28 h-28" }: { className?: string }) {
  return (
    <svg viewBox="0 0 160 160" className={className} aria-label="男主 K">
      <defs>
        <radialGradient id="kAura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#67e8f9" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#0ea5e9" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="80" cy="84" r="66" fill="url(#kAura)" />
      {/* Windbreaker & scarf */}
      <path d="M40,144 Q48,112 80,112 Q112,112 120,144 Z" fill="#1e3a5f" stroke="#38bdf8" strokeWidth="1.4" />
      <path d="M56,112 Q80,124 104,112 L100,126 Q80,134 60,126 Z" fill="#0ea5e9" opacity="0.85" />
      {/* Face */}
      <circle cx="80" cy="80" r="27" fill="#fde2cc" stroke="#1e293b" strokeWidth="1.4" />
      {/* Hair */}
      <path d="M51,76 Q54,44 82,46 Q108,46 109,76 Q98,62 84,64 Q66,62 51,76 Z" fill="#1e293b" />
      {/* Gentle smiling eyes */}
      <path d="M65,80 Q69,75 73,80" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M87,80 Q91,75 95,80" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M74,93 Q80,98 86,93" fill="none" stroke="#be123c" strokeWidth="1.7" strokeLinecap="round" />
      {/* Glowing star envelope */}
      <g transform="translate(114, 114) rotate(12)">
        <rect x="-12" y="-8" width="24" height="16" rx="2" fill="#fef9c3" stroke="#f59e0b" strokeWidth="1.4" />
        <path d="M-12,-8 L0,1 L12,-8" fill="none" stroke="#f59e0b" strokeWidth="1.4" />
        <circle cx="0" cy="1" r="2.5" fill="#f43f5e" />
      </g>
    </svg>
  );
}
