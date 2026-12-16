import React from 'react';
import { Video } from 'lucide-react';
import { TechSkillItem } from '../data/content';

export const SkillIconBadge: React.FC<{ id: TechSkillItem['id']; size?: number }> = ({
  id,
  size = 42,
}) => {
  switch (id) {
    case 'premiere':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#00005B" />
          <rect x="1" y="1" width="46" height="46" rx="10" stroke="#9999FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="-0.5"
          >
            Pr
          </text>
        </svg>
      );

    case 'aftereffects':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#00005B" />
          <rect x="1" y="1" width="46" height="46" rx="10" stroke="#9999FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#9999FF"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="-0.5"
          >
            Ae
          </text>
        </svg>
      );

    case 'photoshop':
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#001E36" />
          <rect x="1" y="1" width="46" height="46" rx="10" stroke="#31A8FF" strokeOpacity="0.35" strokeWidth="1.5" />
          <text
            x="24"
            y="30.5"
            textAnchor="middle"
            fill="#31A8FF"
            fontFamily="Outfit, sans-serif"
            fontWeight="800"
            fontSize="20"
            letterSpacing="-0.5"
          >
            Ps
          </text>
        </svg>
      );

    case 'obs':
      return (
        <img
          src="./images/skills/obs-logo.png"
          alt="OBS Studio"
          width={size}
          height={size}
          style={{
            width: size,
            height: size,
            objectFit: 'contain',
            borderRadius: '11px',
            display: 'block',
          }}
        />
      );

    case 'vmix':
      // Official vMix 3x3 colored grid squares (blue, green top-right, orange bottom-left)
      return (
        <svg width={size} height={size} viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <rect width="48" height="48" rx="11" fill="#FFFFFF" stroke="#E5E7EB" strokeWidth="1.2" />
          {/* Row 1 */}
          <rect x="8.5" y="8.5" width="9" height="9" fill="#2074B8" />
          <rect x="19.5" y="8.5" width="9" height="9" fill="#2074B8" />
          <rect x="30.5" y="8.5" width="9" height="9" fill="#4BB543" />
          {/* Row 2 */}
          <rect x="8.5" y="19.5" width="9" height="9" fill="#2074B8" />
          <rect x="19.5" y="19.5" width="9" height="9" fill="#2074B8" />
          <rect x="30.5" y="19.5" width="9" height="9" fill="#2074B8" />
          {/* Row 3 */}
          <rect x="8.5" y="30.5" width="9" height="9" fill="#F59E0B" />
          <rect x="19.5" y="30.5" width="9" height="9" fill="#2074B8" />
          <rect x="30.5" y="30.5" width="9" height="9" fill="#2074B8" />
        </svg>
      );

    case 'camera':
    default:
      return (
        <div
          style={{
            width: size,
            height: size,
            borderRadius: '11px',
            background: 'linear-gradient(135deg, #DF2929 0%, #B91C1C 100%)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
          }}
        >
          <Video size={Math.round(size * 0.5)} />
        </div>
      );
  }
};
