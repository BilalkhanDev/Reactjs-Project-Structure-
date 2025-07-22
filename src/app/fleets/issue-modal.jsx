


import React from "react";
import { Input } from "../../components/input";
import { Textarea } from "../../components/textarea";
import { Button } from "../../components/button";
import { Field, Label } from "../../components/fieldset";
import { Select } from "../../components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { PhotoIcon } from "@heroicons/react/24/solid";
import { repairPriorityClass } from "../common/extras.jsx";
import{labels} from "../common/extras.jsx";
import FleetService from "../../services/fleetService/index.js";

// Validation Schema
const issueValidationSchema = Yup.object({
  fleetId: Yup.string().required("Fleet ID is required"),
  serviceId: Yup.string().required("Service ID is required"),
  priority: Yup.string().required("Priority is required"),
  summary: Yup.string().required("Summary is required"),
  description: Yup.string().required("Description is required"),
  labels: Yup.string().required("Label is required"),
  primaryMeter: Yup.string().required("Primary Meter is required"),
  reportedBy: Yup.string().required("Reported By is required"),
  assignedTo: Yup.string().required("Assigned To is required"),
  primaryMeterDue: Yup.string().required("Primary Meter Due To is required"),
  dueDate: Yup.date().required("Due Date is required"),
  reportedDate: Yup.date().required("Reported Date is required"),
  photos: Yup.array().min(1, "At least one photo is required"),
  documents: Yup.array().min(1, "At least one document is required"),
});

const IssueModal = ({ onClose }) => {
  const initialValues = {
    fleetId: "",
    serviceId: "",
    priority: "",
    summary: "",
    description: "",
    labels: "",
    primaryMeter: "",
    reportedBy: "",
    assignedTo: "",
    primaryMeterDue: "",
    dueDate: null,
    reportedDate:null,
    photos: [],
    documents: [],
  };

  // const handleIssueSubmit = async (values, { resetForm }) => {
  //   try {
  //     const formData = new FormData();

  //     formData.append("fleetId", values.fleetId);
  //     formData.append("serviceId", values.serviceId);
  //     formData.append("priority", values.priority);
  //     formData.append("summary", values.summary);
  //     formData.append("description", values.description);
  //     formData.append("labels", values.labels);
  //     formData.append("primaryMeter", values.primaryMeter);
  //     formData.append("reportedBy", values.reportedBy);
  //     formData.append("assignedTo", values.assignedTo);
  //     formData.append("primaryMeterDue", values.primaryMeterDue);
  //     formData.append("dueDate", values.dueDate.toISOString());
  //     formData.append("reportedDate", values.reportedDate.toISOString());

  //     values.photos.forEach((file) => formData.append("photos", file));
  //     values.documents.forEach((file) => formData.append("documents", file));

  //     // TODO: Replace with your API call
  //     console.log("Submitted Issue FormData:", values);

  //     resetForm();
  //     onClose();
  //   } catch (error) {
  //     console.error("Failed to submit issue:", error);
  //   }
  // };
  const handleIssueSubmit = async (values, { resetForm }) => {
  try {
    const formData = new FormData();

    formData.append("fleetId", values.fleetId);
    formData.append("serviceId", values.serviceId);
    formData.append("priority", values.priority);
    formData.append("summary", values.summary);
    formData.append("description", values.description);
    formData.append("labels", values.labels);
    formData.append("primaryMeter", values.primaryMeter);
    formData.append("reportedBy", values.reportedBy);
    formData.append("assignedTo", values.assignedTo);
    formData.append("primaryMeterDue", values.primaryMeterDue);

    if (values.dueDate)
      formData.append("dueDate", values.dueDate.toISOString());
    if (values.reportedDate)
      formData.append("reportedDate", values.reportedDate.toISOString());

    values.photos.forEach((file) => formData.append("photos", file));
    values.documents.forEach((file) => formData.append("documents", file));

    // 🔥 LIVE API CALL
    const response = await FleetService.addIssues(formData);

    console.log("Issue Created Successfully:", response);

    resetForm();
    onClose();
  } catch (error) {
    console.error("Failed to submit issue:", error);
  }
};


  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
      <div className="bg-white rounded-lg p-6 w-full max-w-4xl shadow-lg max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-lg font-bold">Add Issue</h2>
          <button onClick={onClose} className="text-gray-500 text-2xl">
            &times;
          </button>
        </div>

        <Formik
          initialValues={initialValues}
          validationSchema={issueValidationSchema}
          onSubmit={handleIssueSubmit}
        >
          {({ values, handleChange, setFieldValue }) => (
            <Form className="space-y-4">
              {/* Basic Fields */}
              <div className="grid grid-cols-2 gap-4">
                <Field>
                  <Label>Fleet ID</Label>
                  <Input
                    name="fleetId"
                    value={values.fleetId}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="fleetId"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                <Field>
                  <Label>Service ID</Label>
                  <Input
                    name="serviceId"
                    value={values.serviceId}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="serviceId"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                <Field>
                  <Label> Priority</Label>
                  <Select
                    name="priority"
                    value={values.priority}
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
                    name="priority"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>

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

                <Field>
                  <Label>Primary Meter</Label>
                  <Input
                    name="primaryMeter"
                    value={values.primaryMeter}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="primaryMeter"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>
                <Field>
                  <Label>Primary Meter Due</Label>
                  <Input
                    name="primaryMeterDue"
                    value={values.primaryMeterDue}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="primaryMeterDue"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                <Field>
                  <Label>Reported By</Label>
                  <Input
                    name="reportedBy"
                    value={values.reportedBy}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="reportedBy"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                <Field>
                  <Label>Assigned To</Label>
                  <Input
                    name="assignedTo"
                    value={values.assignedTo}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="assignedTo"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>
                <Field>
                  <Label>Reported Date</Label>
                  <DatePicker
                    selected={values.reportedDate}
                    onChange={(date) => setFieldValue("reportedDate", date)}
                    dateFormat="yyyy/MM/dd"
                    placeholderText="Select date"
                    className="w-full  border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 p-2 before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm rounded-lg"
                  />
                  <ErrorMessage
                    name="reportedDate"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
                <Field>
                  <Label>Due Date</Label>
                  <DatePicker
                    selected={values.dueDate}
                    onChange={(date) => setFieldValue("dueDate", date)}
                    dateFormat="yyyy/MM/dd"
                    placeholderText="Select  date"
                    className="w-full  border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 p-2 before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm rounded-lg"
                  />
                  <ErrorMessage
                    name="dueDate"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
                <Field>
                  <Label>Summary</Label>
                  <Textarea
                    name="summary"
                    value={values.summary}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="summary"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                <Field>
                  <Label>Description</Label>
                  <Textarea
                    name="description"
                    value={values.description}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="description"
                    component="div"
                    className="text-red-500 text-xs"
                  />
                </Field>

                {/* File Upload: Documents */}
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
                            id="document-upload"
                            name="documents"
                            type="file"
                            multiple
                            onChange={(e) =>
                              setFieldValue(
                                "documents",
                                Array.from(e.currentTarget.files)
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </Field>

                {/* File Upload: Photos */}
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
                            id="document-upload"
                            name="photos"
                            type="file"
                            multiple
                            onChange={(e) =>
                              setFieldValue(
                                "photos",
                                Array.from(e.currentTarget.files)
                              )
                            }
                          />
                        </label>
                      </div>
                    </div>
                  </div>
                </Field>
              </div>

              {/* Buttons */}
              <div className="flex justify-end space-x-2 pt-4">
                <Button type="button" onClick={onClose}>
                  Cancel
                </Button>
                <Button type="submit">Save</Button>
              </div>
            </Form>
          )}
        </Formik>
      </div>
    </div>
  );
};

export default IssueModal;
