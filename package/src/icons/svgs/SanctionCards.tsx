import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import { semanticColors } from '../../styles/colors';
import type { IconProps } from '../Icon';

export const SanctionCards = (props: IconProps) => (
  <Svg width={18} height={18} viewBox="0 0 18 18" fill="none" {...props}>
    <Path
      fill={props.iconColor}
      d="M14.344 16.875H6.469a2.53 2.53 0 0 1-2.532-2.531V6.469A2.53 2.53 0 0 1 6.47 3.937h7.875a2.53 2.53 0 0 1 2.531 2.532v7.875a2.53 2.53 0 0 1-2.531 2.531"
    />
    <Path
      fill={props.secondaryIconColor ?? semanticColors.icons.active}
      d="M5.625 2.813h8.293a2.54 2.54 0 0 0-2.387-1.688H3.656a2.53 2.53 0 0 0-2.531 2.531v7.875a2.54 2.54 0 0 0 1.688 2.387V5.625a2.813 2.813 0 0 1 2.812-2.812"
    />
  </Svg>
);

/**

<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 18 18" fill="none"><path d="M14.344 16.875H6.469a2.53 2.53 0 0 1-2.532-2.531V6.469A2.53 2.53 0 0 1 6.47 3.937h7.875a2.53 2.53 0 0 1 2.531 2.532v7.875a2.53 2.53 0 0 1-2.531 2.531" fill="#5DABFA"/><path d="M5.625 2.813h8.293a2.54 2.54 0 0 0-2.387-1.688H3.656a2.53 2.53 0 0 0-2.531 2.531v7.875a2.54 2.54 0 0 0 1.688 2.387V5.625a2.813 2.813 0 0 1 2.812-2.812" fill="#8AC4FF"/></svg>

*/
