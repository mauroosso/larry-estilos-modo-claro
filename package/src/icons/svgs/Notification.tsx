import * as React from 'react';
import Svg, { Path } from 'react-native-svg';

import type { IconProps } from '../Icon';

export type NotificationProps = IconProps & {
  /** @default 'solid' */
  type?: 'solid' | 'outline';
};

export const Notification = ({ type = 'solid', ...props }: NotificationProps) => {
  const pathProps = type === 'solid' ? { fill: props.iconColor } : { stroke: props.iconColor };

  return (
    <Svg width={20} height={20} viewBox="0 0 20 20" fill="none" {...props}>
      <Path
        {...pathProps}
        d="M12.863 17.222a.472.472 0 0 1 .438.633C12.793 19.112 11.507 20 10 20s-2.795-.89-3.303-2.143a.47.47 0 0 1 .44-.633zM10 0c3.587 0 6.605 2.767 7.022 6.437l.383 3.383c.095.842.437 1.632.977 2.267 1.148 1.353.217 3.467-1.527 3.468H3.145c-1.745 0-2.678-2.117-1.528-3.467.54-.637.88-1.427.975-2.267l.385-3.383C3.393 2.767 6.412 0 10 0"
      />
    </Svg>
  );
};

/**
<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 20 20" fill="none"><path d="M12.863 17.222a.472.472 0 0 1 .438.633C12.793 19.112 11.507 20 10 20s-2.795-.89-3.303-2.143a.47.47 0 0 1 .44-.633zM10 0c3.587 0 6.605 2.767 7.022 6.437l.383 3.383c.095.842.437 1.632.977 2.267 1.148 1.353.217 3.467-1.527 3.468H3.145c-1.745 0-2.678-2.117-1.528-3.467.54-.637.88-1.427.975-2.267l.385-3.383C3.393 2.767 6.412 0 10 0" fill="#fff"/></svg>
*/
