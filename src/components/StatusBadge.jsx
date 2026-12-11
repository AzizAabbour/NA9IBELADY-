import {
  ClockIcon,
  UpdateIcon,
  CheckCircledIcon,
  CrossCircledIcon,
} from '@radix-ui/react-icons';
import { getStatusById } from '../constants/statuses';

const STATUS_ICONS = {
  pending: ClockIcon,
  'in-progress': UpdateIcon,
  resolved: CheckCircledIcon,
  rejected: CrossCircledIcon,
};

export function StatusBadge({ status }) {
  const info = getStatusById(status);
  const Icon = STATUS_ICONS[status] || ClockIcon;

  return (
    <span
      className="badge"
      style={{
        color: info.color,
        backgroundColor: info.bgColor,
        borderColor: info.borderColor,
      }}
    >
      <Icon width={13} height={13} />
      <span>{info.label}</span>
    </span>
  );
}
