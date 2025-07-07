// components/StatusBadge.jsx or .tsx
import { Badge } from '../../components/badge'
// to sentense case 
export function toSentenceCase(str) {
  if (!str) return '';
  return str
    .toLowerCase()
    .split(' ')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
const getColor = (status) => {

  switch (status?.toLowerCase()) {
    case 'active':
      return 'lime'
    case 'inactive':
      return 'yellow'
    case 'archived':
      return 'gray'
    default:
      return 'zinc'
  }
}

export function StatusBadge({ action }) {
  return (
    <Badge color={getColor(action)}>
      {toSentenceCase(action)}
    </Badge>
  )
}