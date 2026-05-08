import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Comment = (props: IconProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 32 32"
    fill="none"
    {...props}
  >
    <Path
      d="M16,26 C14.832,26 13.704,25.864 12.62,25.633 L7.912,28.463 L7.975,23.824 C4.366,21.654 2,18.066 2,14 C2,7.373 8.268,2 16,2 C23.732,2 30,7.373 30,14 C30,20.628 23.732,26 16,26 Z M16,0 C7.164,0 0,6.269 0,14 C0,18.419 2.345,22.354 6,24.919 L6,32 L13.009,27.747 C13.979,27.907 14.977,28 16,28 C24.836,28 32,21.732 32,14 C32,6.269 24.836,0 16,0 Z"
      fill={props.iconColor}
    />
  </Svg>
);
