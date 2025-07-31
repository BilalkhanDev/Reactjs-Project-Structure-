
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
import { PhotoIcon } from "@heroicons/react/24/solid";
import Spinner from "components/spinner";
import fleetService from "../service/fleet.service";
import { filterUpdateFields } from "../../../utils/dataFilterationUtils";
import FileUpload from "../../common/FileUpload";
import { labels, repairPriorityClass } from "../../../constant/options";
import { useRef } from "react";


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
  //  documents: Yup.array()
  //   .of(Yup.mixed())
  //   .min(1, " document is required")
  //   .max(3, "Cannot upload more than 3 documents"),
});

const IssueForm = ({closeModal, issueId,fleetId,serviceId,fetchServiceData}) => {
  const fetchServiceDetails = useRef(false);
  const fetchFleetDetails = useRef(false);
  const fetchIssueDetails = useRef(false);
  const [fleets, setFleets] = useState([]);
  const [services, setService] = useState([]);
   console.log("serviceId", serviceId);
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

  useEffect(() => {
    if (fetchFleetDetails.current) return;
    fetchFleetDetails.current = true; 
    const fetchFleetData = async () => {
      try {
        const fleetData = await fleetService.getFleets();
        setFleets(fleetData || []);
      } catch (error) {
        console.error("Failed to fetch fleet data:", error);
      }
    };
    fetchFleetData();
  }, []); 

    useEffect(() => {
       if (fetchServiceDetails.current) return;
       fetchServiceDetails.current = true;
    const fetchServiceId = async () => {
      try {
        const serviceData = await fleetService.getAllServiceHistory(fleetId);
        setService(serviceData || []);
      } catch (error) {
        console.error("Failed to fetch fleet data:", error);
      }
    };
    fetchServiceId();
  }, []); 

  useEffect(() => {
    const fetchServiceData = async () => {
      try {
        const data = await fleetService.getIssuesById(issueId);
        console.log("Fetched Issue Data:", data);
        const formattedData = {
          ...data,
          fleetId: data.fleetId || fleetId,
          dueDate: data.dueDate ? new Date(data.dueDate) : null,
          reportedDate: data.reportedDate ? new Date(data.reportedDate) : null,
          documents: Array.isArray(data.documents) ? data.documents : []
        };
        setFormInitials(formattedData);
      } catch (error) {
        console.error("Failed to fetch service data or issues:", error);
      }
    };

      if (issueId && !fetchIssueDetails.current) {
        fetchIssueDetails.current = true;
        fetchServiceData();
      } else {
        setFormInitials(formInitials);
      }
  }, [issueId]);


const handleIssueSubmit = async (values, { resetForm }) => {
  console.log("Form Data to Submit:", values);

  try {
    // --- Ensure fleetId & serviceId are present ---
    if (!values.fleetId) {
      values.fleetId = fleetId;  // <-- Assign correct fleetId here
    }
    if (!values.serviceId) {
      values.serviceId = serviceId;  // <-- Assign correct serviceId here
    }

    if (issueId) {
      // --- Update Case ---
      const normalFields = filterUpdateFields(values);
      console.log("Filtered Fields for Update:", normalFields, values);
    
      const response = await fleetService.updateIssue(issueId, normalFields);
      console.log("Issue Updated Successfully", response);
    } else {
      // --- Create Case ---
      const formData = new FormData();

      // Append all normal fields except documents
      Object.entries(values).forEach(([key, value]) => {

        if (value instanceof Date) {
          formData.append(key, value.toISOString());
        } else {
          formData.append(key, value);
        }
      });

      // Append files under 'documents'
      if (Array.isArray(values.documents)) {
        values.documents.forEach((doc) => {
          if (doc instanceof File) {
            formData.append("documents", doc);  // Multiple files under same key
          }
        });
      }

      // Debug: Log FormData payload
      console.log("FormData Payload:");
      for (let [key, value] of formData.entries()) {
        if (value instanceof File) {
          console.log(`${key}: File ->`, value.name);
        } else {
          console.log(`${key}:`, value);
        }
      }

      const response = await fleetService.addIssues(formData);
      console.log("Issue Created Successfully", response);
    }

    fetchServiceData();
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
      // validationSchema={issueValidationSchema}
      onSubmit={handleIssueSubmit}
    >
      {({ values, handleChange, setFieldValue,validateField, isSubmitting }) => (
       
        <Form className="space-y-4">
          {/* Basic Fields */}
          <div className="grid grid-cols-2 gap-4">
            <Field>
              <Label>Fleet ID</Label>
              <Select
                name="fleetId"
                value={fleetId} 
                onChange={handleChange}
                disabled={!!values.fleetId}
              >
                <option value="">Select Fleet</option>
                {fleets.map((fleet) => (
                  <option key={fleet._id} value={fleet._id}>
                    {fleet?.losDetails?.title}-{fleet?.driverCarNumber}-
                    {fleet?.setiDecall}
                  </option>
                ))}
              </Select>
              <ErrorMessage
                name="fleetId"
                component="div"
                className="text-red-500 text-xs"
              />
            </Field>
            <Field>
              <Label>Service ID</Label>
              <Select
                name="serviceId"
                value={serviceId}
                onChange={handleChange}
                disabled={!!values.serviceId}
              >
                <option value="">Select Service Id</option>
                {services.map((service) => (
                  <option key={service._id} value={service._id}>
                    {service?._id}
                  </option>
                ))}
              </Select>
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
