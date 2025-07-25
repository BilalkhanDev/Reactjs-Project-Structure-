import React, {useState , useEffect} from "react";
import { Field, Label } from "../../components/fieldset";
import { Input } from "../../components/input";
import { Button } from "../../components/button";
import { Select } from "../../components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import DatePicker from "react-datepicker";
import { repairPriorityClass } from "../common/extras.jsx";
import{labels} from "../common/extras.jsx";
import{Textarea} from "../../components/textarea"
import "react-datepicker/dist/react-datepicker.css";
import { PhotoIcon } from "@heroicons/react/24/solid";
import FleetService from "../../services/fleetService/index.js";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";
// import { useDropzone } from "react-dropzone";
import { filterFormData } from "../common/utility.jsx";
import GenericModal from "../common/common-utility.jsx";
import { PencilSquareIcon } from "@heroicons/react/24/outline";
import IssueModal from "./issue-modal.jsx";
import Spinner from "../../components/spinner.jsx";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../components/table";

const validationSchema = Yup.object({
  fleetId: Yup.string().required("FleetId is required"),
  repairPriorityClass: Yup.string().required(
    "Repair Priority Class is required"
  ),
  odometer: Yup.string().required("Odometer is required"),
  completionDate: Yup.date().required("Completion Date is required"),
  startDate: Yup.date().required("Start Date is required"),
  reference: Yup.string().required("Reference is required"),
  labels: Yup.string().required("Label is required"),
  comments: Yup.string().required("Comment is required"),
  // photos: Yup.array().min(1, "At least one photo is required"),
  // documents: Yup.array().min(1, "At least one document is required"),
});

const ServiceForm = () => {
  const { serviceId } = useParams();
  const isEditMode = serviceId;
  const navigate = useNavigate();
  const [isIssueModalOpen, setIsIssueModalOpen] = useState(false);
  const [fleets, setFleets] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [issues, setIssues] = useState([]);
  const [issueId, setIssueId] = useState([]);
  const [formInitials, setFormInitials] = useState({
       fleetId: "",
    repairPriorityClass: "",
    odometer: "",
    completionDate: "",
    startDate: "",
    reference: "",
    labels: "",
    comments: "",
    photos: [],
    documents: [],
  });

useEffect(() => {
  const fetchAllData = async () => {
    try {
      const fleetData = await FleetService.getFleets();
      setFleets(fleetData || []);

      const vendorResponse = await FleetService.getVendor();
      setVendors(vendorResponse?.data || []);

      // If editing, fetch the service data
      if (serviceId) {
        const data = await FleetService.getServiceHistory(serviceId);
        const formattedData = {
          ...data,
          startDate: new Date(data.startDate),
          completionDate: new Date(data.completionDate),
          photos: [],
          documents: [],
        };
        setFormInitials(formattedData);
      }
    } catch (error) {
      console.error("Failed to fetch data:", error);
    }
  };

  fetchAllData();
}, [serviceId]);

 const fetchServiceData = async () => {
   try {
     const data = await FleetService.getServiceHistory(serviceId);
     const formattedData = {
       ...data,
       startDate: new Date(data.startDate),
       completionDate: new Date(data.completionDate),
       photos: [],
       documents: [],
     };
     setFormInitials(formattedData);

     // Fetch Issues List
     // const issuesData = await FleetService.getIssues(serviceId);
     setIssues(data.issues || []);
   } catch (error) {
     console.error("Failed to fetch service data or issues:", error);
   }
 };
   useEffect(() => {
  if (isEditMode && serviceId) {
    fetchServiceData();
  } else {
    setFormInitials(formInitials);
  }
}, [isEditMode, serviceId]);


const handleSubmit = async (values, { resetForm }) => {
  try {
    let formData;

    if (isEditMode) {
      // --- EDIT CASE ---
      formData = filterFormData(values);
      console.log("Form Data (Edit):", formData);
      const response = await FleetService.updateServiceHistory(serviceId, formData);
      console.log("API Response:", response);
    } else {
      // --- ADD CASE: Append Fields ---
      formData = new FormData();

      Object.entries(values).forEach(([key, value]) => {
        if (value === null || value === undefined || value === "") return;

        // Handle Date fields
        if (value instanceof Date) {
          formData.append(key, value.toISOString());
        }
        // Handle Files Arrays (if any, like photos/documents)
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

      // Debug FormData Entries

      const response = await FleetService.addServiceHistory(formData, true);
      console.log("API Response (Add):", response);
    }

    resetForm();
    navigate("/fleets");
  } catch (error) {
    console.error("Error submitting form:", error);
  }
};


  const closeModal = () => {
    console.log("Modal Close Function Called from Parent");
    setIsIssueModalOpen(false);
  };
  const handleIssueModalOpen = (id) => {
    console.log("Issue Modal Open Function Called from Parent");
    setIsIssueModalOpen(true);
    setIssueId(id);
  }
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        {isEditMode ? "Edit" : "Add Service"}
      </h2>
      <Formik
        initialValues={formInitials}
        enableReinitialize
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, setFieldValue, isSubmitting }) => (
          <Form className="grid grid-cols-2 gap-4">
            <div>
              <Field>
                <Label>Fleet</Label>
                <Select
                  name="fleetId"
                  value={values.fleetId}
                  onChange={handleChange}
                  disabled={isEditMode}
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
                  <option value="">Select Vendor</option>
                  {Array.isArray(vendors) &&
                    vendors.map((vendor) => (
                      <option key={vendor._id} value={vendor._id}>
                        {vendor.name}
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
              <Field>
                <Label>General Notes</Label>
                <Textarea
                  name="comments"
                  value={values.comments}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="comments"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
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
                          id="photo-upload"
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

            {/* Issues Section - only show in edit mode */}
            {isEditMode && (
              <div className="col-span-2 pt-6">
                <div className="flex justify-between items-center mb-4">
                  <h2 className="text-xl font-semibold">Issues</h2>
                  <Button
                    type="button"
                    onClick={() => {
                      setIssueId(null); // 🟢 Reset issueId to null for Add Mode
                      setIsIssueModalOpen(true);
                    }}
                  >
                    Add Issue
                  </Button>
                </div>
                <div className="rounded-md overflow-hidden">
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
                            Priority
                          </TableHeader>
                          <TableHeader className="text-left text-zinc-900 font-medium">
                            Reported Date
                          </TableHeader>
                          <TableHeader className="text-left text-zinc-900 font-medium">
                            Assigned To
                          </TableHeader>
                          <TableHeader className="text-left text-zinc-900 font-medium">
                            Reported By
                          </TableHeader>
                          <TableHeader className="text-left text-zinc-900 font-medium">
                            Description
                          </TableHeader>
                          <TableHeader className="text-left text-zinc-900 font-medium">
                            Action
                          </TableHeader>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {issues.length > 0 ? (
                          issues.map((issue) => (
                            <TableRow>
                              <TableCell className="text-zinc-500">
                                {issue._id || "-"}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                {issue.priority}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                {new Date(
                                  issue.reportedDate
                                ).toLocaleDateString()}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                {issue.assignedTo || "-"}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                {issue.reportedBy || "-"}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                {issue.description}
                              </TableCell>
                              <TableCell className="text-zinc-500">
                                <PencilSquareIcon
                                  className="w-5 h-5 text-zinc-500 cursor-pointer"
                                  onClick={() =>
                                    handleIssueModalOpen(issue?._id)
                                  }
                                />
                              </TableCell>
                            </TableRow>
                          ))
                        ) : (
                          <TableRow>
                            <TableCell
                              colSpan={6}
                              className="text-center text-zinc-500"
                            >
                              No Issues Found
                            </TableCell>
                          </TableRow>
                        )}
                      </TableBody>
                    </Table>
                  </div>
                </div>
              </div>
            )}

            <div className="col-span-2 flex justify-end pt-6 space-x-3">
              {/* <Button type="submit">Submit</Button> */}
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
      {isIssueModalOpen && (
        <GenericModal
          isOpen={isIssueModalOpen}
          title={issueId ? "Edit" : "Add"}
          onClose={closeModal}
        >
          <IssueModal
            closeModal={closeModal}
            issueId={issueId}
            fetchServiceData={fetchServiceData}
          />
        </GenericModal>
      )}
    </div>
  );
};
export default ServiceForm;
