
import React from "react";
import { useState, useEffect } from "react";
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
import { filterUpdateFields } from "../common/utility.jsx";
// Validation Schema
const issueValidationSchema = Yup.object({
  fleetId: Yup.string().required("Fleet ID is required"),
  serviceId: Yup.string().required("Service ID is required"),
  priority: Yup.string().required("Priority is required"),
  summary: Yup.string().required("Summary is required"),
  description: Yup.string().required("Description is required"),
  labels: Yup.string().required("Label is required"),
  primaryMeter: Yup.number().required("Primary Meter is required"),
  reportedBy: Yup.string().required("Reported By is required"),
  assignedTo: Yup.string().required("Assigned To is required"),
  primaryMeterDue: Yup.string().required("Primary Meter Due To is required"),
  dueDate: Yup.date().required("Due Date is required"),
  reportedDate: Yup.date().required("Reported Date is required"),
  // photos: Yup.array().min(1, "At least one photo is required"),
  // documents: Yup.array().min(1, "At least one document is required"),
});

const IssueModal = ({closeModal, issueId,fetchServiceData }) => {
  console.log("Issue ID:", issueId);
  const [formInitials, setFormInitials] = useState({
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
    reportedDate: null,
    photos: [],
    documents: [],
  });

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const data = await FleetService.getIssuesById(issueId);
        console.log("Fetched Issue Data:", data);
        const formattedData = {
          ...data,
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
          reportedDate: data.reportedDate ? new Date(data.reportedDate) : null,
          photos: [],
          documents: [],
        };
        setFormInitials(formattedData);
      } catch (error) {
        console.error("Failed to fetch service data or issues:", error);
      }
    };

    if (issueId) {
      fetchServiceData();
    } else {
      setFormInitials(formInitials);
    }
  }, [issueId]);

  // const handlecloseModal = () => {
  //   console.log("Modal Close Clicked");
  //   closeModal();
  // };
  //

  const handleIssueSubmit = async (values, { resetForm }) => {
  console.log("Form Data to Submit:", values);

  try {
    let formData;

    if (issueId) {
      // --- UPDATE CASE: Existing logic ---
      formData = filterUpdateFields(values);
      const response = await FleetService.updateIssue(issueId, formData);
      console.log("Issue Updated Successfully", response);
    } else {
      // --- ADD CASE: Append All Fields to FormData ---
      formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") return;

        // Handle Date fields
        if (value instanceof Date) {
          formData.append(key, value.toISOString());
        }
        // Handle Files Arrays (photos, documents)
        else if (Array.isArray(value) && (key === "photos" || key === "documents")) {
          value.forEach((file) => {
            if (file) formData.append(key, file);
          });
        }
        // Normal Fields
        else {
          formData.append(key, value);
        }
      });

      // --- Debug: Log FormData Content ---
      const response = await FleetService.addIssues(formData);
      console.log("Issue Created Successfully", response);
    }
    fetchServiceData()
    resetForm();
    closeModal();
  } catch (error) {
    console.error("Error submitting form:", error);
  }
};


  return (
          <Formik
            enableReinitialize={true}
            initialValues={formInitials}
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
                      disabled={issueId}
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
                      disabled={issueId}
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
                  <Button type="submit">Submit</Button>
                </div>
              </Form>
            )}
          </Formik>
  );
};

export default IssueModal;
