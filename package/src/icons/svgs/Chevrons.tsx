import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export interface ChevronsProps extends IconProps {
  /**
   * Direction of the chevron
   * @default 'up'
   */
  direction?: 'up' | 'down' | 'left' | 'right';
}

export const Chevrons = ({ direction = 'down', ...props }: ChevronsProps) => {
  const rotation = {
    up: 0,
    right: 90,
    down: 180,
    left: -90,
  }[direction];

  return (
    <Svg rotation={rotation} width={16} height={16} viewBox="0 0 16 16" fill="none" {...props}>
      <Path
        stroke={props.iconColor}
        d="M11.334 7.333 8 4 4.667 7.333M11.334 12 8 8.667 4.667 12"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </Svg>
  );
};

/*
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><path d="M11.334 7.333 8 4 4.667 7.333M11.334 12 8 8.667 4.667 12" stroke="#22C55E" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
