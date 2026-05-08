import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const MapPin = (props: IconProps) => (
  <Svg width={17} height={16} viewBox="0 0 17 16" fill="none" {...props}>
    <Path
      d="M14.5 6.667c0 4.666-6 8.666-6 8.666s-6-4-6-8.667a6 6 0 0 1 12 0"
      stroke={props.iconColor}
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M8.5 8.667a2 2 0 1 0 0-4 2 2 0 0 0 0 4"
      stroke={props.iconColor}
      strokeWidth={1.333}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="17" height="16" viewBox="0 0 17 16" fill="none"><path d="M14.5 6.667c0 4.666-6 8.666-6 8.666s-6-4-6-8.667a6 6 0 0 1 12 0" stroke="#9EA7BC" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.5 8.667a2 2 0 1 0 0-4 2 2 0 0 0 0 4" stroke="#9EA7BC" stroke-width="1.333" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
