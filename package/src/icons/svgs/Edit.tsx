import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Edit = (props: IconProps) => (
  <Svg width={15} height={15} viewBox="0 0 15 15" fill="none" {...props}>
    <Path
      d="M10.7998 1.35209C10.9749 1.17699 11.1828 1.0381 11.4115 0.943339C11.6403 0.848578 11.8855 0.799805 12.1331 0.799805C12.3808 0.799805 12.626 0.848578 12.8547 0.943339C13.0835 1.0381 13.2914 1.17699 13.4665 1.35209C13.6416 1.52719 13.7805 1.73505 13.8752 1.96383C13.97 2.1926 14.0188 2.4378 14.0188 2.68542C14.0188 2.93305 13.97 3.17824 13.8752 3.40702C13.7805 3.63579 13.6416 3.84366 13.4665 4.01876L4.46647 13.0188L0.799805 14.0188L1.7998 10.3521L10.7998 1.35209Z"
      stroke={props.iconColor}
      strokeWidth={1.6}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </Svg>
);
