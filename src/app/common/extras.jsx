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
          label: area.title,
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
          label: source.title,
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

  //fleet type
  const [fleetTypOptions, setFleetTypeOptions] = useState([]);
  useEffect(() => {
    async function fetchFleetTypes() {
      try {
        const response = await fleetService.getFleetType();
        setFleetTypeOptions(response || []);
      } catch (error) {
        console.error("Fleet Type fetch failed:", error);
      }
    }
    fetchFleetTypes();
  }, []);

  //fleet company
  const [fleetCompanyOptions, setFleetCompanyOptions] = useState([]);
  useEffect(() => {
    async function fetchFleetCompany() {
      try {
        const response = await fleetService.getAllFleetCompany();
        setFleetCompanyOptions(response || []);
      } catch (error) {
        console.error("Fleet Type fetch failed:", error);
      }
    }
    fetchFleetCompany();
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

   // Fuel Types
  const [fuelTypeOptions, setFuelTypeOptions] = useState([]);
  useEffect(() => {
    async function fetchFuelTypes() {
      try {
        const response = await fleetService.getFuelType();
        setFuelTypeOptions(response || []);
      } catch (error) {
        console.error("Fuel Type fetch failed:", error);
      }
    }
    fetchFuelTypes();
  }, []);

  // Equipments

const [selectedEquipments, setSelectedEquipments] = useState([]);
const [equipmentOptions, setEquipmentOptions] = useState([]);

useEffect(() => {
  async function fetchEquipments() {
    try {
      const response = await fleetService.getEquipments();
      const formatted = response?.results?.map((item) => ({
        label: item.title,
        value: item._id,
        color: "#0984e3", 
      }));
      setEquipmentOptions(formatted);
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
    fleetTypOptions,
    fleetCompanyOptions,
    fuelTypeOptions
  };


}

export const zones = {
  AD: ['Europe/Andorra'],
  AE: ['Asia/Dubai'],
  AF: ['Asia/Kabul'],
  AG: ['America/Antigua'],
  AI: ['America/Anguilla'],
  AL: ['Europe/Tirane'],
  AM: ['Asia/Yerevan'],
  AO: ['Africa/Luanda'],
  AQ: [
    'Antarctica/McMurdo',
    'Antarctica/Casey',
    'Antarctica/Davis',
    'Antarctica/DumontDUrville',
    'Antarctica/Mawson',
    'Antarctica/Palmer',
    'Antarctica/Rothera',
    'Antarctica/Syowa',
    'Antarctica/Troll',
    'Antarctica/Vostok'
  ],
  AR: [
    'America/Argentina/Buenos_Aires',
    'America/Argentina/Cordoba',
    'America/Argentina/Salta',
    'America/Argentina/Jujuy',
    'America/Argentina/Tucuman',
    'America/Argentina/Catamarca',
    'America/Argentina/La_Rioja',
    'America/Argentina/San_Juan',
    'America/Argentina/Mendoza',
    'America/Argentina/San_Luis',
    'America/Argentina/Rio_Gallegos',
    'America/Argentina/Ushuaia'
  ],
  AS: ['Pacific/Pago_Pago'],
  AT: ['Europe/Vienna'],
  AU: [
    'Australia/Lord_Howe',
    'Antarctica/Macquarie',
    'Australia/Hobart',
    'Australia/Melbourne',
    'Australia/Sydney',
    'Australia/Brisbane',
    'Australia/Adelaide',
    'Australia/Darwin',
    'Australia/Perth',
    'Australia/Eucla'
  ],
  AW: ['America/Aruba'],
  AX: ['Europe/Mariehamn'],
  AZ: ['Asia/Baku'],
  BA: ['Europe/Sarajevo'],
  BB: ['America/Barbados'],
  BD: ['Asia/Dhaka'],
  BE: ['Europe/Brussels'],
  BF: ['Africa/Ouagadougou'],
  BG: ['Europe/Sofia'],
  BH: ['Asia/Bahrain'],
  BI: ['Africa/Bujumbura'],
  BJ: ['Africa/Porto-Novo'],
  BL: ['America/St_Barthelemy'],
  BM: ['Atlantic/Bermuda'],
  BN: ['Asia/Brunei'],
  BO: ['America/La_Paz'],
  BQ: ['America/Kralendijk'],
  BR: [
    'America/Noronha',
    'America/Belem',
    'America/Fortaleza',
    'America/Recife',
    'America/Araguaina',
    'America/Maceio',
    'America/Bahia',
    'America/Sao_Paulo',
    'America/Campo_Grande',
    'America/Cuiaba',
    'America/Santarem',
    'America/Porto_Velho',
    'America/Boa_Vista',
    'America/Manaus',
    'America/Eirunepe',
    'America/Rio_Branco'
  ],
  BS: ['America/Nassau'],
  BT: ['Asia/Thimphu'],
  BW: ['Africa/Gaborone'],
  BY: ['Europe/Minsk'],
  BZ: ['America/Belize'],
  CA: [
    'America/St_Johns',
    'America/Halifax',
    'America/Glace_Bay',
    'America/Moncton',
    'America/Goose_Bay',
    'America/Blanc-Sablon',
    'America/Toronto',
    'America/Iqaluit',
    'America/Winnipeg',
    'America/Regina',
    'America/Swift_Current',
    'America/Edmonton',
    'America/Vancouver',
    'America/Dawson',
    'America/Whitehorse',
    'America/Inuvik',
    'America/Cambridge_Bay',
    'America/Dawson_Creek'
  ],
  // Continue similarly for all countries...
};
export const allZones = Object.values(zones).flat();
