import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Play = (props: IconProps) => (
  <Svg width={16} height={16} fill="none" {...props}>
    <Path
      fill={props.iconColor}
      fillRule="evenodd"
      d="M4 4.212c0-.9.947-1.485 1.753-1.083l7.578 3.788a1.21 1.21 0 0 1 0 2.166L5.753 12.87A1.211 1.211 0 0 1 4 11.788V4.212Z"
      clipRule="evenodd"
    />
  </Svg>
);

/*
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="none">
  <path fill-rule="evenodd" clip-rule="evenodd" d="M4 4.21219C4 3.31223 4.94738 2.7269 5.75258 3.12937L13.3306 6.91718C14.2231 7.36333 14.2231 8.63667 13.3306 9.08282L5.75258 12.8706C4.94739 13.2731 4 12.6878 4 11.7878V4.21219Z" fill="white"/>
</svg>
*/
