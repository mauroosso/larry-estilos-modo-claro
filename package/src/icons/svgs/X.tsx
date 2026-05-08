import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const X = (props: IconProps) => (
  <Svg width={16} height={16} fill="none" viewBox="0 0 16 16" {...props}>
    <Path
      stroke={props.iconColor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={1.6}
      d="m12 4.5-8 8m0-8 8 8"
    />
  </Svg>
);

/*
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path d="M12 4.5L4 12.5M4 4.5L12 12.5" stroke="#F59E0B" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
</svg>
*/
