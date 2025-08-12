
import React from "react";
import { useState, useEffect } from "react";
import { Input } from "components/input";
import { Textarea } from "components/textarea";
import { Button } from "components/button";
import { Field, Label } from "components/fieldset";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import Spinner from "components/spinner";
import fleetService from "../service/fleet.service";
import FileUpload from "../../common/FileUpload";
import { labels, repairPriorityClass } from "../../../constant/options";
import { useRef } from "react";
import fileUploadService from "../../../service/fileUpload.service";


// Validation Schema
const issueValidationSchema = Yup.object({
  fleet: Yup.string().trim().required("Fleet ID is required"),
  service: Yup.string().trim().required("Service ID is required"),
  priority: Yup.number()
    .oneOf([0, 1, 2, 3, 4], "Priority must be one of 0,1,2,3,4")
    .typeError("Priority must be a number")
    .required("Priority is required"),
  reportedDate: Yup.date()
    .required("Reported Date is required")
    .typeError("Reported Date is required"),
  summary: Yup.string()
    .trim()
    .required("Summary is required")
    .min(1, "Summary cannot be empty"),
  description: Yup.string()
    .trim()
    .required("Description is required"),
  labels: Yup.number()
    .oneOf([0, 1, 2, 3], "Labels must be one of 0,1,2,3")
    .typeError("Labels must be a number")
    .nullable(),
  primaryMeter: Yup.number()
    .typeError("Primary Meter must be a number")
    .nullable(),
  reportedBy: Yup.string()
    .trim()
    .required("Reported By is required")
    .min(1, "Reported By cannot be empty"),
  assignedTo: Yup.string()
    .trim()
    .nullable(),
  dueDate: Yup.date().nullable(),
  primaryMeterDue: Yup.number()
    .typeError("Primary Meter Due must be a number")
    .nullable(),
  documents: Yup.array()
    .of(Yup.string())
    .nullable(),
});



const IssueForm = ({closeModal, issueId,fleetId,serviceId,fetchService}) => {

  const fetchFleetDetails = useRef(false);
  const fetchIssueDetails = useRef(false);
  const [fleets, setFleets] = useState([]);
  const [services, setService] = useState([]);
  const [formInitials, setFormInitials] = useState({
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
    documents: [],
  });
   
  const fetchFleetData = async () => {
    try {
      const fleetData = await fleetService.getFleets();
      setFleets(fleetData || []);
    } catch (error) {
      console.error("Failed to fetch fleet data:", error);
    }
  };
  const fetchServiceId = async () => {
    try {
      const serviceData = await fleetService.getAllServiceHistory(fleetId);
      setService(serviceData?.results || []);
    } catch (error) {
      console.error("Failed to fetch fleet data:", error);
    }
  };
     const fetchServiceData = async () => {
      try {
        const data = await fleetService.getIssuesById(issueId);
      
        const formattedData = {
          ...data,
          fleet: data?.fleet || fleetId,
          service:data?.service || "",
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
          reportedDate: data.reportedDate ? new Date(data.reportedDate) : null,
          documents: Array.isArray(data.documents) ? data.documents : []
        };
        setFormInitials(formattedData);
      } catch (error) {
        console.error("Failed to fetch service data or issues:", error);
      }
    };
  useEffect(() => {
    if (fetchFleetDetails.current) return;
    fetchFleetDetails.current = true;
    fetchFleetData();
    fetchServiceId();
  }, []);

  useEffect(() => {
    if (issueId && !fetchIssueDetails.current) {
      fetchIssueDetails.current = true;
      fetchServiceData();
    } else {
      setFormInitials(formInitials);
    }
  }, [issueId]);


const handleSubmit = async (values, { resetForm }) => {
  try {
    const formData = new FormData();
    let existingDocs = [];
    let documentUrls = [];

    if (values.documents && values.documents.length > 0) {
      values?.documents?.forEach(doc => {
        if (doc?.path) {
          console.log("Document path", doc);
          formData.append('documents', doc); // Append new file for upload
        } else {
          existingDocs.push(doc);
        }
      });

      formData.append("documentType", "Issue");

      const uploadResponse = await fileUploadService.upload(formData);

      if (uploadResponse?.length > 0) {
      console.log(uploadResponse)

        documentUrls = uploadResponse.map(item => item.documentUrl);
      }

      if (uploadResponse?.length == 0) {
        alert("File upload failed. Please try again.");
        return;
      }
    }

    // Create the payload
    const payload = {
      ...values,
      service: serviceId || values?.service, // Add serviceId to payload if available
    };

    // If we are updating an existing issue, append the new and existing documents
    if (issueId) {
      const updatedDocuments = [
        ...existingDocs, // Keep existing documents
        ...documentUrls, // Add newly uploaded documents
      ];
      payload.documents = updatedDocuments;
    } else {
      // If no issueId, just assign the documentUrls to the payload
      console.log("Document URLs", documentUrls);
      payload.documents = documentUrls;
    }

    // Exclude unwanted fields from the payload
    const fieldsToExclude = [
      "_id", "user", "isActive", "createdAt", "updatedAt", "__v", "issues", "id"
    ];
    fieldsToExclude.forEach(field => delete payload[field]);

    console.log("Payload", payload);

    // Submit the form (add or update the issue)
    const response = issueId
      ? await fleetService.updateIssue(issueId, payload, true)
      : await fleetService.addIssues(payload, true);

    await fetchService(); // Refresh or fetch data after submission
    resetForm(); // Reset the form after successful submission
    closeModal(); // Close the modal after submission

  } catch (error) {
    console.error("Error submitting form:", error);
    alert("An error occurred while uploading the document. Please try again.");
  }
};



  return (
    <Formik
      enableReinitialize={true}
      initialValues={formInitials}
      // validationSchema={issueValidationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, handleChange, setFieldValue,validateField, isSubmitting }) => (
       
        <Form className="space-y-4">
          {/* Basic Fields */}
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label>Fleet ID</Label>
              <Select
                name="fleet"
                value={values.fleet} 
                onChange={handleChange}
                disabled={!!values.fleet}
              >
                <option value="">Select Fleet</option>
                {fleets?.results?.map((fleet) => (
                  <option key={fleet._id} value={fleet._id}>
                    {fleet?.losDetails?.title}-{fleet?.driverCarNumber}-
                    {fleet?.setiDecall}
                  </option>
                ))}
              </Select>
              <ErrorMessage
                name="fleet"
                component="div"
                className="text-red-500 text-xs"
              />
            </Field>
            <Field>
              <Label>Service ID</Label>
              <Select
                name="service"
                value={serviceId}
                onChange={handleChange}
                disabled={!!values.service}
              >
                <option value="">Select Service Id</option>
                {services?.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service?._id}
                  </option>
                ))}
              </Select>
              <ErrorMessage
                name="service"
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
                <FileUpload
                  setFieldValue={setFieldValue}
                  validateField={validateField}
                  files={values.documents}
                  fieldName="documents"
                  accept="application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                />
                <ErrorMessage
                  name="documents"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
          </div>
          {/* Buttons */}
          <div className="flex justify-end space-x-2 pt-4">
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? (
                <div className="flex items-center space-x-2">
                  <Spinner size="sm" variant="primary" />
                  <span>Submitting...</span>
                </div>
              ) : (
                "Submit"
              )}
            </Button>
          </div>
        </Form>
      )}
    </Formik>
  );
};

export default IssueForm;
