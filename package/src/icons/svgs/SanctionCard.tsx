import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const SanctionCard = (props: IconProps) => (
  <Svg width={18} height={18} viewBox="0 0 18 18" fill="none" {...props}>
    <Path
      fill={props.iconColor}
      d="M13.87 17H4.13A3.13 3.13 0 0 1 1 13.87V4.13A3.13 3.13 0 0 1 4.13 1h9.74A3.13 3.13 0 0 1 17 4.13v9.74A3.13 3.13 0 0 1 13.87 17"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M13.87 17H4.13A3.13 3.13 0 0 1 1 13.87V4.13A3.13 3.13 0 0 1 4.13 1h9.74A3.13 3.13 0 0 1 17 4.13v9.74A3.13 3.13 0 0 1 13.87 17" fill="#9EA7BC"/></svg>
*/
