import React, { useEffect, useState } from "react";
import { Field, Label } from "components/fieldset";
import { Input } from "components/input";
import { Select } from "components/select";
import { Button } from "components/button";
import driverService from "../../driver/service/driver.service";
import fleetService from "../../fleet/service/fleet.service"; 

const Driver = ({closeModal,fleet,onAssignComplete }) => {
  const fleetId = fleet?._id || "";
  const [drivers, setDrivers] = useState([]);
  const [formInitials, setFormInitials] = useState({
    assigned_driver: "",
  });

    useEffect(() => {
    if (fleet?.assigned_driver?._id) {
      
      console.log("drivername",fleet?.assigned_driver?._id)
      setFormInitials({
        assigned_driver: fleet.assigned_driver._id,
      });
    }
  }, [fleet]);
 
  useEffect(() => {
    const fetchDrivers = async () => {
      try {
        const data = await driverService.getAllDrivers();
        setDrivers(data || []);
      } catch (error) {
        console.error("Failed to fetch drivers", error);
      }
    };
    fetchDrivers();
  }, []);

  const handleAssign = async () => {
    const payload = { assigned_driver: formInitials.assigned_driver };
    try {
    await fleetService.assignDriver(fleetId, payload);
      
       onAssignComplete();
      closeModal();
    } catch (error) {
      console.error("Error assigning driver", error);
    }
  };

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-4">
        <Field>
          <Label>Fleet ID</Label>
          <Input
            name="fleetId"
            value={fleetId}
            disabled={!!fleetId}
            placeholder="Enter Fleet ID"
          />
        </Field>
        <Field>
          <Label>Driver</Label>
          <Select
            name="driver"
            value={formInitials.assigned_driver}
            onChange={(e) =>
              setFormInitials((prev) => ({
                ...prev,
                assigned_driver: e.target.value,
              }))
            }
          >
            <option value="">Select Driver</option>
            {drivers?.results?.map((driver) => {
              const firstName =
                driver.firstName?.charAt(0).toUpperCase() +
                driver.firstName?.slice(1).toLowerCase();
              const lastName =
                driver.lastName?.charAt(0).toUpperCase() +
                driver.lastName?.slice(1).toLowerCase();

              return (
                <option key={driver._id} value={driver._id}>
                  {firstName} {lastName}
                </option>
              );
            })}
          </Select>
        </Field>
      </div>
      <div className="flex justify-end space-x-2 pt-4">
        <Button type="button" onClick={handleAssign}>
          Assign
        </Button>
      </div>
    </div>
  );
};

export default Driver;
