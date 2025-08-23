import React, { useEffect, useRef, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import fleetService from "../service/fleet.service";
import { Input } from "../../../theme/components/input";
import DatePicker from "react-datepicker";
import { Select } from "components/select";
import { Button } from "../../../theme/components/button";
import FileUpload from "../../common/FileUpload";
import inspectionService from "../service/inspection.service";
import fileUploadService from "../../../service/fileUpload.service";

const InspectionForm = () => {
    const { inspectionId, fleetId } = useParams();
    const fetchDetails = useRef(false);
    const navigate = useNavigate()
    const [selectedInspection, setSelectedInspection] = useState({});
    const [fleets, setFleets] = useState([]);
    const [initialValues, setInitialValues] = useState({});
    const [validationSchema, setValidationSchema] = useState(Yup.object({}));

    useEffect(() => {
        if (!fetchDetails.current) {
            fetchDetails.current = true;
            fetchInspectionById();
            fetchFleets();
        }
    }, []);
    const fetchInspectionById = async () => {
        const response = await inspectionService.getInspectionById(inspectionId);
        setSelectedInspection(response);
        const values = {};
        const shape = {};

        response?.items?.forEach((item) => {
            const { itemId, type, required } = item;

            // Default values for each type
            switch (type) {
                case "photo":
                    values[itemId] = item.value || []; // Always use array format for consistency

                    if (required) {
                        shape[itemId] = Yup.array()
                            .of(
                                Yup.mixed().test(
                                    "file-or-url",
                                    "Must be a valid file or URL",
                                    (val) => val instanceof File || typeof val === "string"
                                )
                            )
                            .min(1, "Photo is required")
                            .max(1, "Only one file is allowed");
                    }
                    break;
                case "date":
                    values[itemId] = "";
                    if (required) {
                        shape[itemId] = Yup.string().required("Date is required");
                    }
                    break;
                case "checkbox":
                case "dropdown":
                    values[itemId] = "";
                    if (required) {
                        shape[itemId] = Yup.string().required("Required");
                    }
                    break;
                case "signature":
                    values[itemId] = "";
                    if (required) {
                        shape[itemId] = Yup.string().required("Signature is required");
                    }
                    break;
                default: // text, number, meter
                    values[itemId] = "";
                    if (required) {
                        shape[itemId] = Yup.string().required("Required");
                    }
                    break;
            }
        });

        // Fleet field
        values.fleetId = fleetId;
        shape.fleetId = Yup.string().required("Fleet is required");

        setInitialValues(values);
        setValidationSchema(Yup.object().shape(shape));
    };


    const fetchFleets = async () => {
        try {
            const response = await fleetService.getFleets();
          
            setFleets(response.results);
        } catch (error) {
            console.log("Error in fetching fleets");
        }
    };

    const groupedItems = () => {
        const sections = selectedInspection.sections || [];
        const items = selectedInspection.items || [];
        const grouped = { ungrouped: items.filter((i) => !i.sectionId) };
        sections.forEach((section) => {
            grouped[section.sectionId] = items.filter((i) => i.sectionId === section.sectionId);
        });
        return grouped;
    };

    const renderInput = (item, values, setFieldValue) => {
        switch (item.type) {
            case "text":
            case "meter":
            case "number":
                return <Field name={item.itemId} as={Input} type="text" />;
            case "date":
                return (
                    <DatePicker
                        selected={values[item.itemId] ? new Date(values[item.itemId]) : null}
                        onChange={(val) => setFieldValue(item.itemId, val.toISOString().split("T")[0])}
                        className="w-full p-2 border rounded-lg"
                        placeholderText="Select date"
                    />
                );
            case "photo":
                return (
                    <div>
                        <FileUpload
                            fieldName={item.itemId}
                            files={values[item.itemId] || []}
                            setFieldValue={setFieldValue}

                        />

                    </div>
                );
            case "checkbox":
                return (
                    <div className="flex gap-4">
                        {['pass', 'fail'].map((opt) => (
                            <label key={opt} className="flex items-center gap-2">
                                <Field type="radio" name={item.itemId} value={opt} />
                                {item.options?.[`${opt}Label`] || opt.toUpperCase()}
                            </label>
                        ))}
                    </div>
                );
            case "dropdown":
                return (
                    <div className="flex gap-4 flex-wrap">
                        {item.options?.map((opt, idx) => (
                            <label key={idx} className="flex items-center gap-2">
                                <Field type="radio" name={item.itemId} value={opt.value} />
                                {opt.value}
                            </label>
                        ))}
                    </div>
                );
            case "signature":
                return <Field name={item.itemId} as={Input} className="border-dashed border-2 italic w-full" placeholder="Sign here..." />;
            default:
                return <div className="text-red-500">Unknown type: {item.type}</div>;
        }
    };

    // const handleSubmit = async (values) => {
    //     const formData = new FormData();

    //     // Add simple fields
    //     formData.append("inspectionId", inspectionId);
    //     formData.append("fleet", values.fleetId);
    //     formData.append(
    //         "inspectedBy",
    //         JSON.stringify({
    //             userId: "665278ce8923ea4a1e90ccf1", // Replace with real user
    //             name: "John Inspector",
    //             email: "john.inspector@example.com",
    //         })
    //     );

    //     // Prepare itemValues (non-file fields)
    //     const itemValues = [];

    //     for (const [itemId, value] of Object.entries(values)) {
    //         if (itemId === "fleet") continue;

    //         if (Array.isArray(value) && value[0] instanceof File) {
    //             formData.append(itemId, value[0]); // upload to backend
    //             itemValues.push({ itemId }); // no value yet, file will be injected in backend
    //         }
    //         else if (value instanceof File) {
    //             formData.append(itemId, value);
    //             itemValues.push({ itemId });
    //         }
    //         else {
    //             itemValues.push({ itemId, value });
    //         }
    //     }
    //     // Add itemValues JSON
    //     formData.append("itemValues", JSON.stringify(itemValues));
    //     formData.append("status", "active");

    //     for (const pair of formData.entries()) {
    //         console.log(pair[0], pair[1]);
    //     }
    //     try {
    //         await inspectionService.inspectionSubmission(formData)
    //         navigate(`/fleets/${fleetId}`)
    //     } catch (err) {
    //         console.error("❌ Submission failed:", err);
    //     }
    // };

  const handleSubmit = async (values) => {
    try {
        let documentUrls = [];
        const existingDocs = [];
        const formData = new FormData();
        
        // Step 1: Separate files from other form values and prepare the formData for file upload
        const itemValues = [];
        const fileKeys = [];

        for (const [itemId, value] of Object.entries(values)) {
            if (itemId === "fleetId") continue; // Skip fleetId (it's already in the payload)
            
            if (Array.isArray(value) && value[0] instanceof File) {
                value.forEach(file => {
                    fileKeys.push(itemId);  // Track the file keys
                    formData.append(itemId, file); // Append file(s) to FormData
                });
                itemValues.push({ itemId });  // Only add the key (itemId) initially
            } else if (value instanceof File) {
                fileKeys.push(itemId);  // Track the file keys
                formData.append(itemId, value); // Append file to FormData
                itemValues.push({ itemId });  // Only add the key (itemId) initially
            } else {
                itemValues.push({ itemId, value });  // Add non-file values directly
            }
        }

        // Step 2: Upload files using the file upload service (if any files exist)
        if (fileKeys.length > 0) {
            formData.append("documentType", "Inspection"); // You can set a specific document type
            const uploadResponse = await fileUploadService.upload(formData);
            
            // Check if file upload was successful
            if (uploadResponse?.length === 0) {
                alert("File upload failed. Please try again.");
                return;
            }

            // Step 3: Replace file paths in the itemValues with the corresponding document URLs
            uploadResponse.forEach((item, index) => {
                const key = fileKeys[index];  // Get the corresponding key for the uploaded file
                const documentUrl = item?.documentUrl; // Get the uploaded file URL
                
                // Update the itemValues with the URL
                itemValues.forEach(item => {
                    if (item.itemId === key) {
                        item.value = documentUrl;  // Replace file path with URL
                    }
                });
            });
        }

        // Step 4: Construct the payload
        const payload = {
            inspectionId: inspectionId,  // Use the actual inspectionId here
            fleet: values.fleetId,       // Use the fleetId from the form
            inspectedBy: {
                userId: "665278ce8923ea4a1e90ccf1",  // Replace with real user details
                name: "John Inspector",
                email: "john.inspector@example.com"
            },
            itemValues: itemValues, // The final array of item values (file paths replaced with URLs)
            status: "active", 
        };

        console.log("Submitting payload:", payload);
        await inspectionService.inspectionSubmission(payload); 

        navigate(`/fleets/${values.fleetId}`);
    } catch (err) {
        console.error("❌ Submission failed:", err);
        customToast.error("Failed to submit inspection. Please try again.");
    }
};


    const grouped = groupedItems();

    if (!Object.keys(initialValues).length) return <div>Loading...</div>;

    return (
        <Formik
            enableReinitialize
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
        >
            {({ values, setFieldValue }) => (
                <Form className="space-y-8">
                    <h1 className="text-xl font-bold">
                        {selectedInspection.name}
                        <span className="ml-2 text-sm text-red-500 font-normal">
                            (* fields are required)
                        </span>
                    </h1>

                    <Field name="fleetId" as={Select} disabled>
                        <option value="">Select Fleet</option>
                        {fleets.map((fleet) => (
                            <option key={fleet._id} value={fleet._id}>
                                {fleet?.losDetails?.title} - {fleet?.driverCarNumber} - {fleet?.setiDecall}
                            </option>
                        ))}
                    </Field>
                    <ErrorMessage name="fleetId" component="div" className="text-red-500 text-sm" />

                    {/* Ungrouped */}
                    <div className="flex flex-wrap -mx-2">
                        {grouped.ungrouped?.map((item) => (
                            <div
                                key={item.itemId}
                                className={`px-2 mb-6 ${item.type === "signature" ? "w-full" : "w-full md:w-1/2 xl:w-1/3"}`}
                            >
                                <label className="block text-sm font-semibold mb-1">{item.name}</label>
                                {renderInput(item, values, setFieldValue)}
                                <ErrorMessage name={item.itemId} component="div" className="text-red-500 text-xs mt-1" />
                            </div>
                        ))}
                    </div>

                    {/* Grouped */}
                    {selectedInspection.sections?.map((section) => (
                        <div key={section.sectionId} className="border-t pt-6">
                            <h2 className="text-lg font-semibold mb-4">{section.name}</h2>
                            <div className="flex flex-wrap -mx-2">
                                {grouped[section.sectionId]?.map((item) => (
                                    <div
                                        key={item.itemId}
                                        className={`px-2 mb-6 ${item.type === "signature"
                                            ? "w-full"
                                            : item.type === "photo"
                                                ? "w-full md:w-1/2 block"
                                                : "w-full md:w-1/2 xl:w-1/3"
                                            }`}
                                    >

                                        <label className="block text-sm font-semibold mb-1">{item.name} {item?.required && <span className="text-red-500"> *</span>}</label>
                                        {renderInput(item, values, setFieldValue)}
                                        <ErrorMessage name={item.itemId} component="div" className="text-red-500 text-xs mt-1" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    ))}

                    <Button type="submit">Submit</Button>
                </Form>
            )}
        </Formik>
    );
};

export default InspectionForm;