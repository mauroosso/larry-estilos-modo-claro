import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const Warning = (props: IconProps) => (
  <Svg width={14} height={12} viewBox="0 0 14 12" fill="none" {...props}>
    <Path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M5.312.777c.59-1.036 2.119-1.036 2.71 0l5.114 8.978C13.71 10.762 12.963 12 11.781 12H1.551C.372 12-.376 10.762.198 9.755zm2.021 8.556a.667.667 0 1 1-1.333 0 .667.667 0 0 1 1.333 0M7.167 4a.5.5 0 0 0-1 0v3.333a.5.5 0 1 0 1 0z"
      fill={props.iconColor || '#eb3333'}
    />
  </Svg>
);

/**
<svg width="14" height="12" viewBox="0 0 14 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M5.312.777c.59-1.036 2.119-1.036 2.71 0l5.114 8.978C13.71 10.762 12.963 12 11.781 12H1.551C.372 12-.376 10.762.198 9.755zm2.021 8.556a.667.667 0 1 1-1.333 0 .667.667 0 0 1 1.333 0M7.167 4a.5.5 0 0 0-1 0v3.333a.5.5 0 1 0 1 0z" fill="#eb3333"/></svg>
*/
