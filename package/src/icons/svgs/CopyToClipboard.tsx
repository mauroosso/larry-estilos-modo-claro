import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const CopyToClipboard = (props: IconProps) => (
  <Svg width={16} height={15.059} viewBox="0 0 16 15.059" fill="none" {...props}>
    <Path
      d="M3.608 9.412H2.98a1.255 1.255 0 0 1-1.255-1.256V2.509A1.255 1.255 0 0 1 2.98 1.254h5.647a1.256 1.256 0 0 1 1.255 1.255v.628m-2.51 2.51h5.647c.693 0 1.255.562 1.255 1.255v5.647c0 .693-.562 1.255-1.255 1.255H7.372a1.255 1.255 0 0 1-1.254-1.255V6.902c0-.693.562-1.255 1.254-1.255"
      stroke={props.iconColor}
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={0.941}
    />
  </Svg>
);

/**
<svg xmlns="http://www.w3.org/2000/svg" width="16" height="15.059" viewBox="0 0 16 15.059" fill="none"><path d="M3.608 9.412H2.98a1.255 1.255 0 0 1-1.255-1.256V2.509A1.255 1.255 0 0 1 2.98 1.254h5.647a1.256 1.256 0 0 1 1.255 1.255v.628m-2.51 2.51h5.647c.693 0 1.255.562 1.255 1.255v5.647c0 .693-.562 1.255-1.255 1.255H7.372a1.255 1.255 0 0 1-1.254-1.255V6.902c0-.693.562-1.255 1.254-1.255" stroke="#5DABFA" stroke-linecap="round" stroke-linejoin="round" stroke-width=".941"/></svg>
*/
