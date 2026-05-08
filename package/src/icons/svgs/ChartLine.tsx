import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const ChartLine = (props: IconProps) => (
  <Svg width={20} height={20} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      fill={props.iconColor}
      d="M3 18h18v2H3v-2Zm0-6 4-4 3 3 5-6 6 6-1.4 1.4-4.6-4.6-5 6-3-3-2.6 2.6L3 12Z"
    />
  </Svg>
);
