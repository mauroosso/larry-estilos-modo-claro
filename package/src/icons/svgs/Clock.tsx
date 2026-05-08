import * as React from 'react';
import Svg, { ClipPath, Defs, G, Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Clock = (props: IconProps) => (
  <Svg width={16} height={16} viewBox="0 0 16 16" fill="none" {...props}>
    <G clipPath="url(#a)">
      <Path
        d="M8 4v4l2.666 1.334m4-1.334A6.667 6.667 0 1 1 1.333 8a6.667 6.667 0 0 1 13.333 0"
        stroke={props.iconColor}
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </G>
    <Defs>
      <ClipPath id="a">
        <Path fill={props.iconColor} d="M0 0h16v16H0z" />
      </ClipPath>
    </Defs>
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none"><g clip-path="url(#a)"><path d="M8 4v4l2.666 1.334m4-1.334A6.667 6.667 0 1 1 1.333 8a6.667 6.667 0 0 1 13.333 0" stroke="#fff" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></g><defs><clipPath id="a"><path fill="#fff" d="M0 0h16v16H0z"/></clipPath></defs></svg>
*/
