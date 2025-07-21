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

export const capitalize = (str) => {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

// vehicleOptions.js
export const capacityOptions = [
  { label: "1", value: 0 },
  { label: "2", value: 1 },
  { label: "3", value: 2 },
  { label: "4", value: 3 },
  { label: "5", value: 4 },
  { label: "6", value: 5 },
  { label: "7", value: 6 },
]

export const repairPriorityClass = [
  { label: "Scheduled", value: 0 },
  { label: "Non-Scheduled", value: 1 },
  { label: "Emergency", value: 2 },
]

export const labels = [
  { label: "CA01-Santa Fe Springs-Office", value: 0 },
  { label: "CA10-San Diego County", value: 1 },
  { label: "CA20-Orange County", value: 2 },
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

// FuelType.js
export const fuelTypes = [
  { label: "petrol", value: 0 },
  { label: "diesel", value: 1 },
  { label: "highOctane", value: 2 },
  { label: "hybrid", value: 3 },
  { label: "ev", value: 4 },
]

// BodyType.js
export const bodyTypes = [
  { label: "mini cut", value: 0 },
  { label: "full cut", value: 1 },
]

// TransmissionType.js
export const transmissionTypes = [
  { label: "automatic", value: 0 },
  { label: "continuously variable", value: 1 },
]

// FuelInjuction.js
export const fuelInductions = [
  { label: "direct injection", value: 0 },
  { label: "fuel injection", value: 1 },
  { label: "sequential electronic fuel injection", value: 2 },
  { label: "sequential multiport fuel injection", value: 3 },
]

// campTypes.js
export const campTypes = [
  { label: "DOHC", value: 0 },
  { label: "OHV", value: 1 },
]

// blockTypes.js
export const blockTypes = [
  { label: "I", value: 0 },
  { label: "V", value: 1 },
]

// Aspiration.js
export const aspirations = [
  { label: "naturally aspirated", value: 0 },
  { label: "twin turbocharger", value: 1 },
]

// driverTypes.js
export const driverTypes = [
  { label: "AWD", value: 0 },
  { label: "FWD", value: 1 },
  { label: "RWD", value: 2 },
]


// brakeSystem.js
export const brakeSystems = [
  { label: "hydraulic", value: 0 },
]
