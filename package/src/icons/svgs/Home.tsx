import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Home = (props: IconProps) => (
  <Svg width={25} height={24} fill="none" {...props}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12.286 1.21a1 1 0 0 1 1.228 0l9 7a1 1 0 0 1 .385.79v11a3 3 0 0 1-3 3H5.9a3 3 0 0 1-3-3V9a1 1 0 0 1 .386-.79zM4.9 9.49V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.49l-8-6.223z"
      fill={props.iconColor}
    />
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M8.9 12a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0v-9h-4v9a1 1 0 1 1-2 0z"
      fill={props.iconColor}
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" fill="none"><path fill-rule="evenodd" clip-rule="evenodd" d="M12.286 1.21a1 1 0 0 1 1.228 0l9 7a1 1 0 0 1 .385.79v11a3 3 0 0 1-3 3H5.9a3 3 0 0 1-3-3V9a1 1 0 0 1 .386-.79zM4.9 9.49V20a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1V9.49l-8-6.223z" fill="#5DABFA"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.9 12a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v10a1 1 0 1 1-2 0v-9h-4v9a1 1 0 1 1-2 0z" fill="#5DABFA"/></svg>
*/
