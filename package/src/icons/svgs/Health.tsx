import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Health = (props: IconProps) => (
  <Svg width={20} height={20} viewBox="0 0 1.25 1.25" {...props}>
    <Path
      fill={props.iconColor}
      d="M1.225.425A.025.025 0 0 0 1.2.4H.875A.025.025 0 0 1 .85.375V.05A.025.025 0 0 0 .825.025h-.4A.025.025 0 0 0 .4.05v.325A.025.025 0 0 1 .375.4H.05a.025.025 0 0 0-.025.025v.4C.025.839.036.85.05.85h.325C.389.85.4.861.4.875V1.2c0 .014.011.025.025.025h.4A.025.025 0 0 0 .85 1.2V.875C.85.861.861.85.875.85H1.2a.025.025 0 0 0 .025-.025z"
    />
  </Svg>
);

/**
<svg width="20" height="20" viewBox="0 0 1.25 1.25" version="1.2" baseProfile="tiny" xmlns="http://www.w3.org/2000/svg" overflow="inherit"><path d="M1.225.425A.025.025 0 0 0 1.2.4H.875A.025.025 0 0 1 .85.375V.05A.025.025 0 0 0 .825.025h-.4A.025.025 0 0 0 .4.05v.325A.025.025 0 0 1 .375.4H.05a.025.025 0 0 0-.025.025v.4C.025.839.036.85.05.85h.325C.389.85.4.861.4.875V1.2c0 .014.011.025.025.025h.4A.025.025 0 0 0 .85 1.2V.875C.85.861.861.85.875.85H1.2a.025.025 0 0 0 .025-.025z"/></svg>
*/
