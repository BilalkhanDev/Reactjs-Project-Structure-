import React, {useState } from "react";
import { Field, Label } from "../../components/fieldset";
import { Input } from "../../components/input";
import { Button } from "../../components/button";
import { Select } from "../../components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import { repairPriorityClass } from "../common/extras.jsx";
import{labels} from "../common/extras.jsx";
import{reference} from "../common/extras.jsx";
import{Textarea} from "../../components/textarea"
import "react-datepicker/dist/react-datepicker.css";
import { PhotoIcon } from "@heroicons/react/24/solid";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/table";
import IssueModal from "./issue-modal.jsx";

const validationSchema = Yup.object({
  fleetId: Yup.string().required("FleetId is required"),
  repairPriorityClass: Yup.string().required("Repair Priority Class is required"),
  odometer: Yup.string().required("Odometer is required"),
  completionDate: Yup.date().required("Completion Date is required"),
  startDate: Yup.date().required("Start Date is required"),
  reference: Yup.string().required("Reference is required"),
  labels: Yup.string().required("Label is required"),
  comments: Yup.string().required("Comment is required"),
});

const ServiceForm = () => {
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);

  const initialValues = {
    fleetId: "",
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
      <h2 className="text-2xl font-bold mb-6">Add Service Entry</h2>

      <Formik
        initialValues={initialValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue }) => (
          <Form className="grid grid-cols-2 gap-4">
            <div>
              <Field>
                <Label>Fleet Id</Label>
                <Input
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
            </div>
            <div>
              <Field>
                <Label>Repair Priority Class</Label>
                <Select
                  name="repairPriorityClass"
                  value={values.repairPriorityClass}
                  onChange={handleChange}
                >
                  <option value="">Select priority</option>
                  {repairPriorityClass.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
                <ErrorMessage
                  name="repairPriorityClass"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>
            <div>
              <Field>
                <Label>Odometer</Label>
                <Input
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
            </div>
            <div>
              <Field>
                <Label>Start Date</Label>
                <DatePicker
                  selected={values.startDate}
                  onChange={(date) => setFieldValue("startDate", date)}
                  dateFormat="yyyy/MM/dd"
                  placeholderText="Select start date"
                  className="w-full  border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 p-2 before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm rounded-lg"
                />
                <ErrorMessage
                  name="startDate"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>
            <div>
              <Field>
                <Label>Completion Date</Label>
                <DatePicker
                  selected={values.completionDate}
                  onChange={(date) => setFieldValue("completionDate", date)}
                  dateFormat="yyyy/MM/dd"
                  placeholderText="Select completion date"
                  className="w-full  border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 p-2 before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm rounded-lg"
                />
                <ErrorMessage
                  name="completionDate"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>

            <div>
              <Field>
                <Label>Vendor</Label>
                <Select
                  name="reference"
                  value={values.reference}
                  onChange={handleChange}
                >
                  <option value="">Select Reference</option>
                  {reference.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
                <ErrorMessage
                  name="reference"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>
            <div>
              <Field>
                <Label>Labels</Label>
                <Select
                  name="labels"
                  value={values.labels}
                  onChange={handleChange}
                >
                  <option value="">Select Label</option>
                  {labels.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </Select>
                <ErrorMessage
                  name="labels"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>

            <div>
              <Field></Field>
            </div>
            <div>
              <Field>
                <Label>Upload Document</Label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                  <div className="text-center">
                    <PhotoIcon
                      aria-hidden="true"
                      className="mx-auto size-12 text-gray-300"
                    />
                    <div className="mt-4 flex text-sm text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 hover:text-indigo-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          name="documents"
                          type="file"
                          onChange={(event) => {
                            setFieldValue(
                              "documents",
                              event.currentTarget.files[0]
                            );
                          }}
                          className="sr-only"
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      PDF, DOCX, PNG up to 10MB
                    </p>
                  </div>
                </div>
              </Field>
            </div>
            <div>
              <Field>
                <Label>Upload Photo</Label>
                <div className="mt-2 flex justify-center rounded-lg border border-dashed border-gray-900/25 px-6 py-10">
                  <div className="text-center">
                    <PhotoIcon
                      aria-hidden="true"
                      className="mx-auto size-12 text-gray-300"
                    />
                    <div className="mt-4 flex text-sm text-gray-600">
                      <label
                        htmlFor="file-upload"
                        className="relative cursor-pointer rounded-md bg-white font-semibold text-indigo-600 hover:text-indigo-500"
                      >
                        <span>Upload a file</span>
                        <input
                          id="file-upload"
                          name="documents"
                          type="file"
                          onChange={(event) => {
                            setFieldValue(
                              "documents",
                              event.currentTarget.files[0]
                            );
                          }}
                          className="sr-only"
                        />
                      </label>
                      <p className="pl-1">or drag and drop</p>
                    </div>
                    <p className="text-xs text-gray-600">
                      PDF, DOCX, PNG up to 10MB
                    </p>
                  </div>
                </div>
              </Field>
            </div>

            {/* Issues Section */}
            <div className="col-span-2 pt-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Issues</h2>
                {/* <Button type="button">Add Issue</Button> */}
                <Button type="button" onClick={() => setIsIssueModalOpen(true)}>
                  Add Issue
                </Button>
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
                          <TableCell className="text-zinc-500">
                            #12345
                          </TableCell>
                          <TableCell className="text-zinc-500">
                            John Doe
                          </TableCell>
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
            <div className="col-span-2 pt-6">
              <h3 className="text-sm mb-2">General Notes</h3>
              <Textarea name="comments" rows="4" onChange={handleChange} />
              <ErrorMessage
                name="comments"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </div>

            <div className="col-span-2 flex justify-end pt-6 space-x-3">
              <Button type="submit">Save</Button>
            </div>
          </Form>
        )}
      </Formik>
      {isIssueModalOpen && (
        <IssueModal onClose={() => setIsIssueModalOpen(false)} />
      )}
    </div>
  );
};
export default ServiceForm;
