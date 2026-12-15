import Svg, {
  Circle,
  Defs,
  G,
  Line,
  LinearGradient,
  Path,
  RadialGradient,
  Rect,
  Stop,
} from 'react-native-svg';

import { MidnightViolet } from '@/constants/theme';

interface SearchVectorIllustrationProps {
  size?: number;
}

export function SearchVectorIllustration({
  size = 220,
}: SearchVectorIllustrationProps) {
  return (
    <Svg
      width={size}
      height={size}
      viewBox="0 0 240 240"
      fill="none"
      accessibilityLabel="Search entertainment illustration"
    >
      <Defs>
        <RadialGradient id="glow" cx="50%" cy="48%" r="50%">
          <Stop offset="0%" stopColor={MidnightViolet.accent} stopOpacity="0.28" />
          <Stop offset="65%" stopColor={MidnightViolet.accent} stopOpacity="0.08" />
          <Stop offset="100%" stopColor={MidnightViolet.accent} stopOpacity="0" />
        </RadialGradient>

        <LinearGradient id="lensGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor={MidnightViolet.surfaceElevated} stopOpacity="0.95" />
          <Stop offset="100%" stopColor={MidnightViolet.surface} stopOpacity="0.85" />
        </LinearGradient>

        <LinearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <Stop offset="0%" stopColor="#A78BFA" />
          <Stop offset="100%" stopColor={MidnightViolet.accent} />
        </LinearGradient>
      </Defs>

      {/* Soft ambient violet glow */}
      <Circle cx="120" cy="116" r="102" fill="url(#glow)" />

      {/* Outer subtle orbital ring */}
      <Circle
        cx="120"
        cy="116"
        r="84"
        stroke={MidnightViolet.borderSubtle}
        strokeWidth="1.2"
        strokeDasharray="5 6"
      />

      {/* Left floating media card (Movie / Film) */}
      <G transform="translate(26, 76) rotate(-10 26 32)">
        <Rect
          x="0"
          y="0"
          width="52"
          height="64"
          rx="10"
          fill={MidnightViolet.surface}
          stroke={MidnightViolet.borderSubtle}
          strokeWidth="1.2"
        />
        <Rect
          x="8"
          y="10"
          width="36"
          height="24"
          rx="5"
          fill={MidnightViolet.surfaceElevated}
        />
        <Path
          d="M23 17.5L31 22L23 26.5V17.5Z"
          fill={MidnightViolet.accent}
          opacity="0.85"
        />
        <Rect
          x="8"
          y="41"
          width="28"
          height="4.5"
          rx="2.25"
          fill={MidnightViolet.textMuted}
          opacity="0.65"
        />
        <Rect
          x="8"
          y="50"
          width="18"
          height="4"
          rx="2"
          fill={MidnightViolet.textMuted}
          opacity="0.35"
        />
      </G>

      {/* Right floating media card (TV / Game) */}
      <G transform="translate(160, 66) rotate(11 26 32)">
        <Rect
          x="0"
          y="0"
          width="52"
          height="64"
          rx="10"
          fill={MidnightViolet.surface}
          stroke={MidnightViolet.borderSubtle}
          strokeWidth="1.2"
        />
        <Rect
          x="8"
          y="10"
          width="36"
          height="24"
          rx="5"
          fill={MidnightViolet.surfaceElevated}
        />
        <Circle cx="20" cy="22" r="3" fill={MidnightViolet.star} opacity="0.9" />
        <Circle cx="32" cy="22" r="3" fill={MidnightViolet.accent} opacity="0.85" />
        <Rect
          x="8"
          y="41"
          width="30"
          height="4.5"
          rx="2.25"
          fill={MidnightViolet.textMuted}
          opacity="0.65"
        />
        <Rect
          x="8"
          y="50"
          width="20"
          height="4"
          rx="2"
          fill={MidnightViolet.textMuted}
          opacity="0.35"
        />
      </G>

      {/* Center magnifying glass */}
      <G>
        {/* Handle */}
        <Line
          x1="146"
          y1="142"
          x2="178"
          y2="174"
          stroke="url(#ringGrad)"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <Line
          x1="146"
          y1="142"
          x2="178"
          y2="174"
          stroke={MidnightViolet.textPrimary}
          strokeOpacity="0.18"
          strokeWidth="4"
          strokeLinecap="round"
        />

        {/* Lens outer ring */}
        <Circle
          cx="114"
          cy="110"
          r="46"
          fill="url(#lensGrad)"
          stroke="url(#ringGrad)"
          strokeWidth="6"
        />

        {/* Inner lens highlight arc */}
        <Path
          d="M84 96C88 83 100 74 114 74"
          stroke={MidnightViolet.textPrimary}
          strokeOpacity="0.35"
          strokeWidth="3.5"
          strokeLinecap="round"
        />

        {/* Stylized search bars inside lens */}
        <Rect
          x="93"
          y="102"
          width="42"
          height="6"
          rx="3"
          fill={MidnightViolet.accent}
          opacity="0.85"
        />
        <Rect
          x="98"
          y="115"
          width="32"
          height="5"
          rx="2.5"
          fill={MidnightViolet.textSecondary}
          opacity="0.45"
        />
      </G>

      {/* Subtle accent sparkles */}
      <Path
        d="M66 44L68 50L74 52L68 54L66 60L64 54L58 52L64 50L66 44Z"
        fill={MidnightViolet.accent}
        opacity="0.8"
      />
      <Circle cx="182" cy="44" r="3" fill={MidnightViolet.star} opacity="0.8" />
      <Circle cx="52" cy="170" r="2.5" fill={MidnightViolet.textSecondary} opacity="0.4" />
    </Svg>
  );
}
