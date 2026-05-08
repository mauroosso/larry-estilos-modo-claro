import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export const PeopleOutline = (props: IconProps) => (
  <Svg width={24} height={24} viewBox="0 0 24 24" fill="none" {...props}>
    <Path
      d="M18.844 7.875c-.138 1.906-1.552 3.375-3.094 3.375s-2.959-1.468-3.094-3.375C12.516 5.892 13.892 4.5 15.75 4.5s3.235 1.428 3.094 3.375"
      fill={props.iconColor}
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M15.75 14.25c-3.055 0-5.993 1.517-6.729 4.472-.097.391.148.778.55.778h12.358c.402 0 .646-.387.55-.778-.736-3.002-3.674-4.472-6.73-4.472Z"
      fill={props.iconColor}
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeMiterlimit={10}
    />
    <Path
      d="M9.375 8.716c-.11 1.522-1.253 2.722-2.484 2.722s-2.377-1.2-2.485-2.722C4.294 7.132 5.406 6 6.891 6s2.596 1.161 2.484 2.716"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <Path
      d="M9.657 14.344c-.846-.388-1.778-.537-2.766-.537-2.437 0-4.786 1.212-5.374 3.572-.077.312.118.621.44.621h5.262"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeMiterlimit={10}
      strokeLinecap="round"
    />
  </Svg>
);

/**
<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.844 7.875c-.138 1.906-1.552 3.375-3.094 3.375s-2.959-1.468-3.094-3.375C12.516 5.892 13.892 4.5 15.75 4.5s3.235 1.428 3.094 3.375" fill="#5DABFA" stroke="#5DABFA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.75 14.25c-3.055 0-5.993 1.517-6.729 4.472-.097.391.148.778.55.778h12.358c.402 0 .646-.387.55-.778-.736-3.002-3.674-4.472-6.73-4.472Z" fill="#5DABFA" stroke="#5DABFA" stroke-width="1.5" stroke-miterlimit="10"/><path d="M9.375 8.716c-.11 1.522-1.253 2.722-2.484 2.722s-2.377-1.2-2.485-2.722C4.294 7.132 5.406 6 6.891 6s2.596 1.161 2.484 2.716" stroke="#5DABFA" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M9.657 14.344c-.846-.388-1.778-.537-2.766-.537-2.437 0-4.786 1.212-5.374 3.572-.077.312.118.621.44.621h5.262" stroke="#5DABFA" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/></svg>
*/
