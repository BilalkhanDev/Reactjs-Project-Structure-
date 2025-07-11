import React from "react";
import { Field, Label } from "../../../components/fieldset";
import { Input } from "../../../components/input";
import { Button } from "../../../components/button";
import { Select } from "../../../components/select";
import { Checkbox } from "../../../components/checkbox";
import { CalendarIcon, ClockIcon } from "@heroicons/react/16/solid";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

const AddServiceForm = ({ onClose }) => {
  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Details</h2>

      {/* Grid layout: 2 columns */}
      <form className="grid grid-cols-2 gap-x-6 gap-y-6">
        {/* Asset */}
        <Field>
          <Label>
            Asset <span className="text-red-500">*</span>
          </Label>
          <Select>
            <option>#094</option>
          </Select>
        </Field>

        {/* Repair Priority Class */}
        <Field>
          <Label>Repair Priority Class</Label>
          <Select>
            <option>Please select</option>
          </Select>
          <p className="text-xs text-gray-500 mt-1 col-span-2">
            Repair Priority Class (VMRS Code Key 16) is a simple way to classify
            whether a service or repair was scheduled, non-scheduled, or an
            emergency.
          </p>
        </Field>

        {/* Odometer */}
        <Field>
          <Label>
            Odometer <span className="text-red-500">*</span>
          </Label>
          <div className="flex items-center gap-2">
            <Input className="w-32" />
            <label className="flex items-center gap-1 text-sm text-gray-600 cursor-pointer">
              <input type="checkbox" className="form-checkbox" />
              Void
            </label>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Last updated: <i>No meter history</i>
          </p>
        </Field>

        {/* Completion Date */}
        <Field>
          <Label>
            Completion Date <span className="text-red-500">*</span>
          </Label>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Input type="date" className="pr-10" />
              <CalendarIcon className="absolute right-2 top-2.5 w-4 h-4 text-gray-400" />
            </div>
            <div className="relative">
              <Input type="time" className="pr-10" />
              <ClockIcon className="absolute right-2 top-2.5 w-4 h-4 text-gray-400" />
            </div>
          </div>
          <div className="flex items-center mt-2 gap-2">
            <Checkbox id="setStartDate" />
            <label htmlFor="setStartDate" className="text-sm text-gray-700">
              Set Start Date
            </label>
          </div>
        </Field>

        {/* Reference */}
        <Field>
          <Label>Reference</Label>
          <Input />
        </Field>

        {/* Vendor */}
        <Field>
          <Label>Vendor</Label>
          <Select>
            <option>Please select</option>
          </Select>
        </Field>

        {/* Labels */}
        <Field>
          <Label>Labels</Label>
          <Select>
            <option>Please select</option>
          </Select>
        </Field>

        {/* Issues Section */}
        <div className="col-span-2 pt-6">
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-semibold">Issues</h2>
            <Button type="button">Add Issue</Button>
          </div>

          <div className=" rounded-md overflow-hidden">
            <div className="h-48 overflow-y-auto">
              <Table
                bleed
                className="[--gutter:--spacing(4)] sm:[--gutter:--spacing(6)]"
              >
                <TableHead>
                  <TableRow>
                    <TableHeader className="text-left text-zinc-900 font-medium">
                      ID
                    </TableHeader>
                    <TableHeader className="text-left text-zinc-900 font-medium">
                      Inspected By
                    </TableHeader>
                    <TableHeader className="text-left text-zinc-900 font-medium">
                      Date
                    </TableHeader>
                    <TableHeader className="text-left text-zinc-900 font-medium">
                      Name
                    </TableHeader>
                    <TableHeader className="text-left text-zinc-900 font-medium">
                      Description
                    </TableHeader>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {[...Array(4)].map((_, i) => (
                    <TableRow key={i}>
                      <TableCell className="text-zinc-500">#12345</TableCell>
                      <TableCell className="text-zinc-500">John Doe</TableCell>
                      <TableCell className="text-zinc-500">
                        2025-07-11
                      </TableCell>
                      <TableCell className="text-zinc-500">
                        Brake Issue
                      </TableCell>
                      <TableCell className="text-zinc-500">
                        Brake pads need replacement
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </div>
        </div>

        {/* General Notes */}
        <div className="col-span-2 pt-6">
          <h3 className="text-sm  mb-2">General Notes</h3>
          <textarea
            className="w-full mt-1 text-sm border rounded-md p-2 "
            rows="4"
            placeholder="Enter any notes relevant to this service..."
          ></textarea>
        </div>

        {/* Actions */}
        <div className="col-span-2 flex justify-end pt-6 space-x-3">
          <Button type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit">Save</Button>
        </div>
      </form>
    </div>
  );
};

export default AddServiceForm;
