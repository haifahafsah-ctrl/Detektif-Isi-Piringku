import React from 'react';
import { NaraPose } from '../types';

interface NaraGuideProps {
  pose: NaraPose;
  message: string;
  label?: string;
  compact?: boolean;
}

const POSE_ACCESSORY: Record<NaraPose, { moodLabel: string; eyeStyle: 'happy' | 'wide' | 'wink'; mouth: 'smile' | 'open' | 'curious'; prop: 'magnifier' | 'clipboard' | 'star' | 'wave' }> = {
  welcome: { moodLabel: 'Ramah & Ceria', eyeStyle: 'happy', mouth: 'open', prop: 'wave' },
  curious: { moodLabel: 'Penuh Rasa Ingin Tahu', eyeStyle: 'wide', mouth: 'curious', prop: 'magnifier' },
  magnifying: { moodLabel: 'Siap Menyelidiki', eyeStyle: 'wide', mouth: 'smile', prop: 'magnifier' },
  explaining: { moodLabel: 'Memandu Materi', eyeStyle: 'happy', mouth: 'open', prop: 'clipboard' },
  discussing: { moodLabel: 'Mengajak Berdiskusi', eyeStyle: 'happy', mouth: 'smile', prop: 'clipboard' },
  thinking: { moodLabel: 'Menyatukan Konsep', eyeStyle: 'wink', mouth: 'smile', prop: 'magnifier' },
  celebrating: { moodLabel: 'Apresiasi Hebat!', eyeStyle: 'happy', mouth: 'open', prop: 'star' },
};

export const NaraAvatarSvg: React.FC<{ pose: NaraPose; className?: string }> = ({
  pose,
  className = 'w-24 h-24',
}) => {
  const cfg = POSE_ACCESSORY[pose];

  return (
    <svg
      viewBox="0 0 160 160"
      className={className}
      role="img"
      aria-label={`Karakter Nara Detektif Gizi dalam pose ${cfg.moodLabel}`}
    >
      {/* Soft sage backdrop circle */}
      <circle cx="80" cy="82" r="70" fill="#E9F3EC" stroke="#C5DEC9" strokeWidth="3" />

      {/* Hair back */}
      <path d="M48 64 C44 92, 46 110, 56 116 L104 116 C114 110, 116 92, 112 64 Z" fill="#3B2F2F" />

      {/* Lab coat & sage shirt */}
      <path d="M40 144 C42 114, 56 104, 80 104 C104 104, 118 114, 120 144 Z" fill="#FFFFFF" stroke="#2D4A38" strokeWidth="2.5" />
      <path d="M68 105 L80 128 L92 105 Z" fill="#5D9B73" />
      {/* Yellow scarf accent */}
      <path d="M63 102 Q80 114 97 102 L94 111 Q80 120 66 111 Z" fill="#F6D878" stroke="#2D4A38" strokeWidth="1.8" />
      {/* Coat pocket & mini badge */}
      <rect x="92" y="121" width="16" height="12" rx="3" fill="#FDF0C4" stroke="#2D4A38" strokeWidth="1.8" />
      <circle cx="62" cy="124" r="4" fill="#E88D48" />

      {/* Neck & Face */}
      <rect x="73" y="92" width="14" height="14" rx="5" fill="#F4C7A1" />
      <circle cx="80" cy="72" r="26" fill="#F4C7A1" stroke="#2D4A38" strokeWidth="2.5" />

      {/* Rosy cheeks */}
      <ellipse cx="62" cy="78" rx="4.5" ry="2.8" fill="#F29DA8" opacity="0.7" />
      <ellipse cx="98" cy="78" rx="4.5" ry="2.8" fill="#F29DA8" opacity="0.7" />

      {/* Hair bangs */}
      <path d="M54 64 C56 48, 104 48, 106 64 C96 57, 86 58, 80 62 C72 57, 62 58, 54 64 Z" fill="#3B2F2F" />

      {/* Glasses */}
      <circle cx="69" cy="70" r="8.5" fill="#FFFFFF" fillOpacity="0.3" stroke="#2D4A38" strokeWidth="2.2" />
      <circle cx="91" cy="70" r="8.5" fill="#FFFFFF" fillOpacity="0.3" stroke="#2D4A38" strokeWidth="2.2" />
      <line x1="77.5" y1="70" x2="82.5" y2="70" stroke="#2D4A38" strokeWidth="2.2" />

      {/* Eyes */}
      {cfg.eyeStyle === 'wink' ? (
        <>
          <circle cx="69" cy="70" r="2.6" fill="#1E2D24" />
          <path d="M87 70 Q91 66 95 70" fill="none" stroke="#1E2D24" strokeWidth="2.3" strokeLinecap="round" />
        </>
      ) : cfg.eyeStyle === 'wide' ? (
        <>
          <circle cx="69" cy="70" r="3.2" fill="#1E2D24" />
          <circle cx="70" cy="68.8" r="1" fill="#FFFFFF" />
          <circle cx="91" cy="70" r="3.2" fill="#1E2D24" />
          <circle cx="92" cy="68.8" r="1" fill="#FFFFFF" />
        </>
      ) : (
        <>
          <circle cx="69" cy="70" r="2.7" fill="#1E2D24" />
          <circle cx="91" cy="70" r="2.7" fill="#1E2D24" />
        </>
      )}

      {/* Mouth */}
      {cfg.mouth === 'open' && (
        <path d="M72 82 Q80 91 88 82 Z" fill="#C94A5A" stroke="#2D4A38" strokeWidth="1.8" />
      )}
      {cfg.mouth === 'smile' && (
        <path d="M72 82 Q80 89 88 82" fill="none" stroke="#2D4A38" strokeWidth="2.3" strokeLinecap="round" />
      )}
      {cfg.mouth === 'curious' && (
        <ellipse cx="80" cy="84" rx="3.8" ry="4.2" fill="#C94A5A" stroke="#2D4A38" strokeWidth="1.8" />
      )}

      {/* Detective Cap */}
      <path d="M51 54 C53 34, 107 34, 109 54 Z" fill="#4C8C64" stroke="#2D4A38" strokeWidth="2.5" />
      <path d="M44 55 Q80 61 116 55 Q104 49 80 51 Q56 49 44 55 Z" fill="#3D7A55" stroke="#2D4A38" strokeWidth="2.2" />
      {/* Leaf emblem on cap */}
      <circle cx="80" cy="43" r="6" fill="#FDF0C4" stroke="#2D4A38" strokeWidth="1.8" />
      <path d="M77 44 Q80 39 83 43 Q80 46 77 44 Z" fill="#3D7A55" />

      {/* Prop */}
      {cfg.prop === 'magnifier' && (
        <g transform="translate(106, 78) rotate(-15)">
          <rect x="6" y="22" width="6" height="22" rx="3" fill="#B57B46" stroke="#2D4A38" strokeWidth="2" />
          <circle cx="9" cy="12" r="12" fill="#DCECE1" fillOpacity="0.65" stroke="#2D4A38" strokeWidth="2.5" />
          <path d="M4 8 Q7 4 12 6" fill="none" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
        </g>
      )}
      {cfg.prop === 'clipboard' && (
        <g transform="translate(105, 92)">
          <rect x="0" y="4" width="24" height="30" rx="4" fill="#FDF0C4" stroke="#2D4A38" strokeWidth="2" />
          <rect x="6" y="0" width="12" height="6" rx="2" fill="#E88D48" stroke="#2D4A38" strokeWidth="1.8" />
          <line x1="5" y1="13" x2="19" y2="13" stroke="#2D4A38" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="5" y1="19" x2="17" y2="19" stroke="#2D4A38" strokeWidth="1.8" strokeLinecap="round" />
          <line x1="5" y1="25" x2="15" y2="25" stroke="#2D4A38" strokeWidth="1.8" strokeLinecap="round" />
        </g>
      )}
      {cfg.prop === 'star' && (
        <g transform="translate(110, 82)">
          <path
            d="M15 2 L19 11 L29 12 L21 19 L23 29 L15 24 L7 29 L9 19 L1 12 L11 11 Z"
            fill="#F6D878"
            stroke="#2D4A38"
            strokeWidth="2"
          />
        </g>
      )}
      {cfg.prop === 'wave' && (
        <g transform="translate(114, 96)">
          <circle cx="10" cy="10" r="8" fill="#F4C7A1" stroke="#2D4A38" strokeWidth="2" />
          <path d="M5 10 Q10 6 15 10" fill="none" stroke="#2D4A38" strokeWidth="1.6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
};

export const NaraGuide: React.FC<NaraGuideProps> = ({
  pose,
  message,
  label = 'Nara · Detektif Gizi',
  compact = false,
}) => {
  return (
    <div
      className={`flex flex-col sm:flex-row items-start sm:items-center gap-4 rounded-2xl bg-[#F1F6F1] border border-[#C5DEC9] ${
        compact ? 'p-4' : 'p-5 sm:p-6'
      }`}
    >
      <div className="shrink-0 mx-auto sm:mx-0">
        <NaraAvatarSvg pose={pose} className={compact ? 'w-20 h-20' : 'w-24 h-24 sm:w-28 sm:h-28'} />
      </div>
      <div className="relative flex-1 bg-white border border-[#DCE6DC] rounded-2xl p-4 sm:p-5 shadow-xs">
        {/* Speech bubble pointer */}
        <div
          className="hidden sm:block absolute -left-2.5 top-7 w-4 h-4 bg-white border-l border-b border-[#DCE6DC] rotate-45"
          aria-hidden="true"
        />
        <p className="text-xs font-semibold text-[#3D7A55] mb-1.5 tracking-wide">
          {label}
        </p>
        <p className="text-[15px] sm:text-base text-[#1E2D24] leading-relaxed font-medium">
          “{message}”
        </p>
      </div>
    </div>
  );
};
