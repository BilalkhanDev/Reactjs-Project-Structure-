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

export const repairPriorityClass = [
  { label: "1", value: 0 },
  { label: "2", value: 1 },
  { label: "3", value: 2 },
  { label: "4", value: 3 },
  { label: "5", value: 4 },
  { label: "6", value: 5 },
  { label: "7", value: 6 },
]

export const labels = [
  { label: "1", value: 0 },
  { label: "2", value: 1 },
  { label: "3", value: 2 },
  { label: "4", value: 3 },
  { label: "5", value: 4 },
  { label: "6", value: 5 },
  { label: "7", value: 6 },
]

export const reference = [
  { label: "1", value: 0 },
  { label: "2", value: 1 },
  { label: "3", value: 2 },
  { label: "4", value: 3 },
  { label: "5", value: 4 },
  { label: "6", value: 5 },
  { label: "7", value: 6 },
]