import * as React from "react";
import Svg, { Circle, Polyline, Rect } from "react-native-svg";
import type { IconProps } from "../Icon";

export const PhotoAlbum = (props: IconProps) => (
  <Svg width={25} height={24} viewBox="0 0 25 24" fill="none" {...props}>
    <Rect
      x={3.5}
      y={7.5}
      width={13.5}
      height={9.5}
      rx={2}
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <Rect
      x={7.0}
      y={4.0}
      width={14.5}
      height={10.5}
      rx={2}
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
    />
    <Polyline
      points="9.2 12.5 12.1 9.6 14.2 11.6 16.2 9.6 19.8 13.0"
      stroke={props.iconColor}
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      vectorEffect="non-scaling-stroke"
      fill="none"
    />
    <Circle
      cx={15.8}
      cy={7.6}
      r={1.4}
      stroke={props.iconColor}
      strokeWidth={1.5}
      vectorEffect="non-scaling-stroke"
      fill="none"
    />
  </Svg>
);
