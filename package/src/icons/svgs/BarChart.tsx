import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const BarChart = (props: IconProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      stroke={props.iconColor}
      d="M12 20V10m6 10V4M6 20v-4"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 20V10m6 10V4M6 20v-4" stroke="#5DABFA" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
