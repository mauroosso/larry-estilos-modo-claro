import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Trophy = (props: IconProps) => (
  <Svg width={25} height={24} viewBox="0 0 25 24" fill="none" {...props}>
    <Path
      d="M8.55 21.75h7.5m-3.75 0v-6m6-5.25c0-2.374-.004-6.31-.006-7.5a.75.75 0 0 0-.75-.75l-10.49.012a.75.75 0 0 0-.75.748c0 1.433-.006 6.055-.006 7.49 0 3.013 3.89 5.25 6 5.25S18.3 13.513 18.3 10.5"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M6.3 4.5H2.55v.75c0 2.588 1.572 5.25 3.75 5.25m12-6h3.75v.75c0 2.588-1.573 5.25-3.75 5.25"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="25" height="24" viewBox="0 0 25 24" fill="none"><path d="M8.55 21.75h7.5m-3.75 0v-6m6-5.25c0-2.374-.004-6.31-.006-7.5a.75.75 0 0 0-.75-.75l-10.49.012a.75.75 0 0 0-.75.748c0 1.433-.006 6.055-.006 7.49 0 3.013 3.89 5.25 6 5.25S18.3 13.513 18.3 10.5" stroke="#9EA7BC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M6.3 4.5H2.55v.75c0 2.588 1.572 5.25 3.75 5.25m12-6h3.75v.75c0 2.588-1.573 5.25-3.75 5.25" stroke="#9EA7BC" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
*/
