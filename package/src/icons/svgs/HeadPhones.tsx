import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Headphones = (props: IconProps) => (
  <Svg
    width={24}
    height={24}
    viewBox="0 0 32 32"
    fill="none"
    {...props}
  >
    <Path
      d="M5 17.4v-3.5C5 7.9 9.9 3 16 3s11 4.9 11 10.9v3.5"
      stroke={props.iconColor}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M27 15v3.4C27 24.3 22.1 29 16 29v-2h3"
      stroke={props.iconColor}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9 22v-8c-2.2 0-4 1.8-4 4s1.8 4 4 4z"
      stroke={props.iconColor}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M23 14v8c2.2 0 4-1.8 4-4s-1.8-4-4-4z"
      stroke={props.iconColor}
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
