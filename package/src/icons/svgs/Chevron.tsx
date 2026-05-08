/*import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export interface ChevronProps extends IconProps {
  /**
   * Direction of the chevron
   * @default 'down'
   
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Chevron = ({ direction = 'down', ...props }: ChevronProps) => {
  const rotation = {
    up: 90,
    down: -90,
    left: 0,
    right: 180,
  }[direction];

  return (
    <Svg width={20} height={20} rotation={rotation} viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        stroke={props.iconColor}
        d="M12.5 15L7.5 10L12.5 5"
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

/*
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 28 28" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M10.0814 13.0213C10.3401 12.6978 10.8121 12.6454 11.1355 12.9041L14.0004 15.196L16.8652 12.9041C17.1886 12.6454 17.6606 12.6978 17.9193 13.0213C18.1781 13.3447 18.1257 13.8167 17.8022 14.0754L14.4689 16.7421C14.195 16.9612 13.8057 16.9612 13.5318 16.7421L10.1985 14.0754C9.87505 13.8167 9.82261 13.3447 10.0814 13.0213Z" fill="white"/>
</svg>
*/
import * as React from 'react';
import Svg, { Path } from 'react-native-svg';
import type { IconProps } from '../Icon';

export interface ChevronProps extends IconProps {
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Chevron = ({ direction = 'down', ...props }: ChevronProps) => {
  const rotation = {
    up: '90deg',
    down: '-90deg',
    left: '0deg',
    right: '180deg',
  }[direction];

  return (
    <Svg
      width={20}
      height={20}
      viewBox="0 0 20 20"
      fill="none"
      
      style={{ transform: [{ rotate: rotation }] }}
      
      originX={10}
      originY={10}

      vectorEffect="non-scaling-stroke"
      {...props}
    >
      <Path
        d="M12.5 15L7.5 10L12.5 5"
        stroke={props.iconColor}
        strokeWidth={1.5}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};
