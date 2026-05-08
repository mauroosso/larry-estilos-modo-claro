import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const ArrowCircle = (props: IconProps) => (
  <Svg width={20} height={21.25} viewBox="0 0 20 21.25" fill="none" {...props}>
    <Path
      stroke={props.iconColor}
      d="m10 13.959 3.332-3.334m0 0L10 7.292m3.332 3.333H6.666m11.666 0a8.334 8.334 0 1 1-16.666 0 8.334 8.334 0 0 1 16.666 0"
      strokeWidth={1.875}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="21.25" viewBox="0 0 20 21.25" fill="none"><path d="m10 13.959 3.332-3.334m0 0L10 7.292m3.332 3.333H6.666m11.666 0a8.334 8.334 0 1 1-16.666 0 8.334 8.334 0 0 1 16.666 0" stroke="#191B1E" stroke-width="1.875" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
