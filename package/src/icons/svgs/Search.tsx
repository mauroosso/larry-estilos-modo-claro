import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Search = (props: IconProps) => (
  <Svg width={25} height={24} viewBox="0 0 25 24" fill="none" {...props}>
    <Path
      d="m21.7 21-4.35-4.35M19.7 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none"><path d="m21.7 21-4.35-4.35M19.7 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0" stroke="#9EA7BC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
