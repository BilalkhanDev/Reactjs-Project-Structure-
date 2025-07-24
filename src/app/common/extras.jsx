// components/StatusBadge.jsx or .tsx
import { Badge } from '../../components/badge'
import { useEffect, useState } from "react";
import FleetService from "../../services/fleetService/index.js";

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

export function useFleetExtras() {
  // Service Area
  const [selectedServiceAreas, setSelectedServiceAreas] = useState([]);
  const [serviceAreaOptions, setServiceAreaOptions] = useState([]);

  useEffect(() => {
    async function fetchServiceAreas() {
      try {
        const response = await FleetService.getServiceArea();
        const formatted = response.map(area => ({
          label: area.name,
          value: area._id,
          color: "#007bff",
        }));
        setServiceAreaOptions(formatted);
      } catch (error) {
        console.error("Service Area fetch failed:", error);
      }
    }
    fetchServiceAreas();
  }, []);

  // Level of Service
  const [losOptions, setLosOptions] = useState([]);
  useEffect(() => {
    async function fetchLOSOptions() {
      try {
        const response = await FleetService.getLos();
        setLosOptions(response || []);
      } catch (error) {
        console.error("LOS fetch failed:", error);
      }
    }
    fetchLOSOptions();
  }, []);

  // Funding Sources
  const [selectedFundingSources, setSelectedFundingSources] = useState([]);
  const [fundingSourceOptions, setFundingSourceOptions] = useState([]);
  useEffect(() => {
    async function fetchFundingSources() {
      try {
        const response = await FleetService.getFundingSourec();
        const formatted = response.map(source => ({
          label: source.displayName,
          value: source._id,
          color: "#6c5ce7",
        }));
        setFundingSourceOptions(formatted);
      } catch (error) {
        console.error("Funding source fetch failed:", error);
      }
    }
    fetchFundingSources();
  }, []);

  // Space Types
  const [spaceTypeOptions, setSpaceTypeOptions] = useState([]);
  useEffect(() => {
    async function fetchSpaceTypes() {
      try {
        const response = await FleetService.getSpaceTypes();
        setSpaceTypeOptions(response || []);
      } catch (error) {
        console.error("Space Type fetch failed:", error);
      }
    }
    fetchSpaceTypes();
  }, []);

  // Equipments

const [equipmentOptions, setEquipmentOptions] = useState([]);

useEffect(() => {
  async function fetchEquipments() {
    try {
      const response = await FleetService.getEquipments();
      if (Array.isArray(response)) {
        const formatted = response.map((item) => ({
          label: item.title,
          value: item._id,
        }));
        setEquipmentOptions(formatted);
      } else {
        console.error("Invalid equipment format:", response);
      }
    } catch (error) {
      console.error("Equipment fetch failed:", error);
    }
  }

  fetchEquipments();
}, []);



  return {
    selectedServiceAreas,
    setSelectedServiceAreas,
    serviceAreaOptions,
    losOptions,
    selectedFundingSources,
    setSelectedFundingSources,
    fundingSourceOptions,
    spaceTypeOptions,
    equipmentOptions,
  };
}