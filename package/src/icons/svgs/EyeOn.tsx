import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const EyeOn = (props: IconProps) => (
  <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
    <Path
      d="M.833 10S4.166 3.333 10 3.333 19.166 10 19.166 10 15.833 16.666 10 16.666.833 10 .833 10"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M.833 10S4.166 3.333 10 3.333 19.166 10 19.166 10 15.833 16.666 10 16.666.833 10 .833 10" stroke="#9EA7BC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5" stroke="#9EA7BC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
