import * as React from 'react';
import type { SvgProps } from 'react-native-svg';
import Svg, { Circle, ClipPath, Defs, G, Rect } from 'react-native-svg';
import { accentColors } from '../styles/colors';

export const AvatarDefaultImage = ({ ...props }: SvgProps) => {
  return (
    <Svg width={32} height={32} fill="none" viewBox="0 0 32 32" {...props}>
      <G clipPath="url(#a)">
        <Rect width={32} height={32} fill={accentColors.purple._700} rx={16} />
        <Circle cx={16} cy={34} r={14} fill={accentColors.purple._500} />
        <Circle cx={16} cy={13} r={5} fill={accentColors.purple._500} />
      </G>
      <Defs>
        <ClipPath id="a">
          <Rect width={32} height={32} fill="#fff" rx={16} />
        </ClipPath>
      </Defs>
    </Svg>
  );
};

/**
<svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 32 32" fill="none">
  <g clip-path="url(#clip0_298_5738)">
    <rect width="32" height="32" rx="16" fill="#483983"/>
    <circle cx="16" cy="34" r="14" fill="#775CDF"/>
    <circle cx="16" cy="13" r="5" fill="#775CDF"/>
  </g>
  <defs>
    <clipPath id="clip0_298_5738">
      <rect width="32" height="32" rx="16" fill="white"/>
    </clipPath>
  </defs>
</svg>
*/
