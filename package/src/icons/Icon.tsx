import type React from 'react';
import type { SvgProps } from 'react-native-svg';
import { useSemanticColors } from '../hooks/useSemanticColors';
import { ArrowCircle } from './svgs/ArrowRightCircle';
import { BallGeneric } from './svgs/BallGeneric';
import { BarChart } from './svgs/BarChart';
import { Camera } from './svgs/Camera';
import { CameraSwitch } from './svgs/CameraSwitch';
import { ChartLine } from './svgs/ChartLine';
import { Chevron } from './svgs/Chevron';
import { Chevrons } from './svgs/Chevrons';
import { Clock } from './svgs/Clock';
import { Comment } from './svgs/Comment';
import { CopyToClipboard } from './svgs/CopyToClipboard';
import { Delete } from './svgs/Delete';
import { Edit } from './svgs/Edit';
import { ExternalLink } from './svgs/ExternalLink';
import { EyeOff } from './svgs/EyeOff';
import { EyeOn } from './svgs/EyeOn';
import { Faq } from './svgs/Faq';
import { Feature } from './svgs/Feature';
import { Globe } from './svgs/Globe';
import { HandballBall } from './svgs/HandballBall';
import { Headphones } from './svgs/HeadPhones';
import { Health } from './svgs/Health';
import { Home } from './svgs/Home';
import { MapPin } from './svgs/MapPin';
import { Minus } from './svgs/Minus';
import { Moon } from './svgs/Moon';
import { MoreVertical } from './svgs/MoreVertical';
import { Note } from './svgs/Note';
import { Notification } from './svgs/Notification';
import { PeopleOutline } from './svgs/PeopleOutline';
import { PhotoAlbum } from './svgs/PhotoAlbum';
import { Play } from './svgs/Play';
import { PlayingField } from './svgs/PlayingField';
import { Plus } from './svgs/Plus';
import { SanctionCard } from './svgs/SanctionCard';
import { SanctionCards } from './svgs/SanctionCards';
import { Search } from './svgs/Search';
import { Settings } from './svgs/Settings';
import { Share } from './svgs/Share';
import { Shield } from './svgs/Shield';
import { SoccerBall } from './svgs/SoccerBall';
import { Star } from './svgs/Star';
import { Sun } from './svgs/Sun';
import { Trophy } from './svgs/Trophy';
import { User } from './svgs/User';
import { Warning } from './svgs/Warning';
import { X } from './svgs/X';
import { EyeOnAlt } from './svgs/EyeOnAlt';
import { EyeOffAlt } from './svgs/EyeOffAlt';



const iconMap = {
  arrowCircle: ArrowCircle,
  ballGeneric: BallGeneric,
  barChart: BarChart,
  camera: Camera,
  cameraSwitch: CameraSwitch,
  chartLine: ChartLine,
  chevronDown: (props: IconProps) => <Chevron direction="down" {...props} />,
  chevronLeft: (props: IconProps) => <Chevron direction="left" {...props} />,
  chevronRight: (props: IconProps) => <Chevron direction="right" {...props} />,
  chevronUp: (props: IconProps) => <Chevron direction="up" {...props} />,
  chevronsDown: (props: IconProps) => <Chevrons direction="down" {...props} />,
  chevronsLeft: (props: IconProps) => <Chevrons direction="left" {...props} />,
  chevronsRight: (props: IconProps) => <Chevrons direction="right" {...props} />,
  chevronsUp: (props: IconProps) => <Chevrons direction="up" {...props} />,
  clock: Clock,
  comment:Comment,
  copyToClipboard: CopyToClipboard,
  delete: Delete,
  edit: Edit,
  externalLink:ExternalLink,
  eyeOffAlt: EyeOffAlt,
  eyeOff: EyeOff,
  eyeOnAlt: EyeOnAlt,
  eyeOn: EyeOn,
  faq:Faq,
  feature: Feature,
  globe: Globe,
  handballBall: HandballBall,
  headPhones: Headphones,
  health: Health,
  home: Home,
  mapPin: MapPin,
  minus: Minus,
  moon: Moon,
  moreVertical: MoreVertical,
  note:Note,
  notification: Notification,
  notificationOutline: (props: IconProps) => <Notification type="outline" {...props} />,
  peopleOutline: PeopleOutline,
  photoAlbum: PhotoAlbum,
  play: Play,
  playingField: PlayingField,
  plus: Plus,
  sanctionCard: SanctionCard,
  sanctionCards: SanctionCards,
  search: Search,
  settings: Settings,
  share: Share,
  shield: Shield,
  soccerBall: SoccerBall,
  star: Star,
  sun: Sun,
  trophy: Trophy,
  user: User,
  warning: Warning,
  x: X,
};

export interface IconProps extends SvgProps {
  iconColor: string;
  secondaryIconColor?: string;
}

export type IconName = keyof typeof iconMap;

export interface IconComponentProps extends SvgProps {
  name: IconName;
  iconColor?: IconProps['iconColor'];
  secondaryIconColor?: IconProps['secondaryIconColor'];
}

export function Icon({ name, iconColor, ...props }: IconComponentProps) {
  const colors = useSemanticColors();
  const resolvedColor = iconColor ?? colors.icons.active;
  const Component = iconMap[name];
  if (!Component) {
    throw new Error(`Icon with name "${name}" does not exist.`);
  }

  return <Component iconColor={resolvedColor} {...props} />;
}
