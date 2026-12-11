import {
  ExclamationTriangleIcon,
  TrashIcon,
  SunIcon,
  BlendingModeIcon,
  HomeIcon,
  Crosshair2Icon,
  DotsHorizontalIcon,
} from '@radix-ui/react-icons';
import { getCategoryById } from '../constants/categories';

const CATEGORY_ICONS = {
  'road-damage': ExclamationTriangleIcon,
  'waste-management': TrashIcon,
  'street-lighting': SunIcon,
  'water-problems': BlendingModeIcon,
  'public-infrastructure': HomeIcon,
  'traffic-safety': Crosshair2Icon,
  other: DotsHorizontalIcon,
};

export function CategoryBadge({ category }) {
  const info = getCategoryById(category);
  const Icon = CATEGORY_ICONS[category] || DotsHorizontalIcon;

  return (
    <span
      className="badge"
      style={{
        color: info.color,
        backgroundColor: info.bgColor,
        borderColor: 'transparent',
      }}
    >
      <Icon width={13} height={13} />
      <span>{info.label}</span>
    </span>
  );
}
