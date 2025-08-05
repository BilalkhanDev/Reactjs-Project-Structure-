import { useEffect, useState } from "react";
import fleetService from "../fleet/service/fleet.service";
import losService from "../levelOfService/service/los.service";
import spaceTypeService from "../spaceType/service/spaceType.service";
import fundingSourceService from "../fundingSource/service/fs.service";


export function useFleetExtras() {
  // Service Area
  const [selectedServiceAreas, setSelectedServiceAreas] = useState([]);
  const [serviceAreaOptions, setServiceAreaOptions] = useState([]);

  useEffect(() => {
    async function fetchServiceAreas() {
      try {
        const response = await fleetService.getServiceArea();
        const formatted = response?.results?.map(area => ({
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
        const response = await losService.getLos();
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
        const response = await fundingSourceService.getFundingSourec();
        const formatted = response?.results?.map(source => ({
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
        const response = await spaceTypeService.getSpaceTypes();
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
      const response = await fleetService.getEquipments();
      if (Array.isArray(response)) {
        const formatted = response?.results?.map((item) => ({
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