import React from "react";
import { Field, Label } from "../../../components/fieldset";
import { Input } from "../../../components/input";
import { Button } from "../../../components/button";
import { Select } from "../../../components/select";
import { Checkbox } from "../../../components/checkbox";
import { CalendarIcon, ClockIcon } from "@heroicons/react/16/solid";
import * as Yup from 'yup';
import { Formik, Form, ErrorMessage } from 'formik';
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../components/table";

const validationSchema = Yup.object({
  fleetId: Yup.string().required('FleetId is required'),
  repairPriorityClass: Yup.string().required('Repair Priority Class is required'),
  odometer: Yup.string().required('Odometer is required'),
  completionDate: Yup.string().required('Completion Date is required'),
  startDate: Yup.string().required('Start Date is required'),
  reference: Yup.string().required('Reference is required'),
  labels: Yup.string().required('Label is required'),
  comments: Yup.string().required('Comment is required'),
});

const AddServiceForm = ({ onClose }) => {
    const initialValues = {
    fleetId :"",
    repairPriorityClass: "",
    odometer: "",
    completionDate: "",
    startDate: "",
    reference: "",
    labels: "",
    comments: "",
    photos: "",
    documents: "",
    };

    const handleSubmit = (values) => {
        console.log("Form Submitted:", values);
    };
  return (
    <div>
      <h2 className="text-xl font-semibold mb-6">Details</h2>

      {/* Grid layout: 2 columns */}
      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue }) => (
          <form className="grid grid-cols-2 gap-4">
            {/* Asset */}
            <Field>
              <Label>Fleet Id</Label>
              <Input
                type="text"
                name="fleetId"
                value={values.fleetId}
                onChange={handleChange}
              />
              <ErrorMessage
                name="fleetId"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>

            {/* Repair Priority Class */}
            <Field>
              <Label>Repair Priority Class</Label>
              <Select
                type="text"
                name="repairPriorityClass"
                value={values.repairPriorityClass}
                onChange={handleChange}
              />
              <ErrorMessage
                name="repairPriorityClass"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>

            {/* Odometer */}

            <Field>
              <Label>Odometer</Label>
              <Input
                type="text"
                name="odometer"
                value={values.odometer}
                onChange={handleChange}
              />
              <ErrorMessage
                name="odometer"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>


            {/* Reference */}
            <Field>
              <Label>Reference</Label>
              <Select
                type="text"
                name="reference"
                value={values.repairPriorityClass}
                onChange={handleChange}
              />
              <ErrorMessage
                name="reference"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            {/* <Field>
              <Label>Reference</Label>
              <Input />
            </Field> */}

            {/* Vendor */}

            <Field>
              <Label>Labels</Label>
              <Select
                type="text"
                name="labels"
                value={values.labels}
                onChange={handleChange}
              />
              <ErrorMessage
                name="labels"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            {/* Actions */}
            <div className="col-span-2 flex justify-end pt-6 space-x-3">
              <Button type="button" onClick={onClose}>
                Cancel
              </Button>
              <Button type="submit">Save</Button>
            </div>
          </form>
        )}
      </Formik>
    </div>
  );
};

export default AddServiceForm;
