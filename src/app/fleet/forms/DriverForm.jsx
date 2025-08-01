import React from "react";
import { Field, Label } from "components/fieldset";
import { Input } from "components/input";
import { Select } from "components/select";
import { Button } from "components/button";

const DriverForm = ({ fleet }) => {
  const fleetId = fleet?._id || "";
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
          <Select name="driver">
            <option value="">Select Driver</option>
            <option value="driver1">John Doe</option>
            <option value="driver2">Jane Smith</option>
            <option value="driver3">Michael Brown</option>
          </Select>
        </Field>
      </div>
      <div className="flex justify-end space-x-2 pt-4">
        <Button type="submit">Assign</Button>
      </div>
    </div>
  );
};

export default DriverForm;
