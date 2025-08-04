import React, { useState, useEffect } from "react";
import { Field, Label } from "components/fieldset";
import { Input } from "components/input";
import { Button } from "components/button";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from "components/spinner.jsx";
import { useNavigate, useParams } from "react-router-dom";
import fleetService from "../fleet/service/fleet.service";

// Dummy Dropdowns
const statuses = ["Active", "Inactive"];
const timeZones = ["UTC+5", "UTC+6", "UTC+7"];

// Validation Schema (Only for fields in formValues)
const validationSchema = Yup.object({
  name: Yup.string().required("Name is required"),
  contactNumber: Yup.string().required("Contact Number is required"),
  phoneNumber: Yup.string().required("Phone Number is required"),
  email: Yup.string().email("Invalid email").required("Email is required"),
  address: Yup.string().required("Address is required"),
  city: Yup.string().required("City is required"),
  state: Yup.string().required("State is required"),
  zipcode: Yup.string().required("Zipcode is required"),
  apt: Yup.string(),
  timeZone: Yup.string().required("Time Zone is required"),
  status: Yup.string().required("Status is required"),
});

const FSForm = ({ initialData = null }) => {
  const { driverId } = useParams();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    name: "",
    contactNumber: "",
    phoneNumber: "",
    email: "",
    address: "",
    city: "",
    state: "",
    zipcode: "",
    apt: "",
    timeZone: "",
    status: "",
  });

  useEffect(() => {
    if (initialData) {
      setFormValues((prev) => ({
        ...prev,
        ...initialData,
      }));
    }
  }, [initialData]);

  const handleSubmit = async (values, { resetForm }) => {
    const payload = { ...values };

    try {
      if (driverId) {
        console.log("Updating driver with ID:", driverId, payload);
        await fleetService.updateDriverById(driverId, payload);
      } else {
        console.log("Creating new driver", payload);
        await fleetService.createDriver(payload);
      }
      resetForm();
      navigate("/drivers");
    } catch (error) {
      console.error("Error submitting driver data:", error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Add</h2>
      <Formik
        enableReinitialize
        initialValues={formValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
      >
        {({ values, handleChange, isSubmitting }) => {
          console.log("Current Form Values:", values);

          return (
            <Form className="grid grid-cols-2 gap-4">
              <Field>
                <Label>Name</Label>
                <Input name="name" value={values.name} onChange={handleChange} />
                <ErrorMessage name="name" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Contact Number</Label>
                <Input name="contactNumber" value={values.contactNumber} onChange={handleChange} />
                <ErrorMessage name="contactNumber" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Phone Number</Label>
                <Input name="phoneNumber" value={values.phoneNumber} onChange={handleChange} />
                <ErrorMessage name="phoneNumber" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Email Address</Label>
                <Input name="email" value={values.email} onChange={handleChange} />
                <ErrorMessage name="email" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Address</Label>
                <Input name="address" value={values.address} onChange={handleChange} />
                <ErrorMessage name="address" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>City</Label>
                <Input name="city" value={values.city} onChange={handleChange} />
                <ErrorMessage name="city" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>State</Label>
                <Input name="state" value={values.state} onChange={handleChange} />
                <ErrorMessage name="state" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Zipcode</Label>
                <Input name="zipcode" value={values.zipcode} onChange={handleChange} />
                <ErrorMessage name="zipcode" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>APT (Optional)</Label>
                <Input name="apt" value={values.apt} onChange={handleChange} />
                <ErrorMessage name="apt" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Time Zone</Label>
                <Select name="timeZone" value={values.timeZone} onChange={handleChange}>
                  <option value="">Select Time Zone</option>
                  {timeZones.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </Select>
                <ErrorMessage name="timeZone" component="div" className="text-red-500 text-xs mt-1" />
              </Field>
              <Field>
                <Label>Status</Label>
                <Select name="status" value={values.status} onChange={handleChange}>
                  <option value="">Select Status</option>
                  {statuses.map((stat) => (
                    <option key={stat} value={stat}>
                      {stat}
                    </option>
                  ))}
                </Select>
                <ErrorMessage name="status" component="div" className="text-red-500 text-xs mt-1" />
              </Field>

              <div className="col-span-2 flex justify-end pt-6 space-x-3">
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
          );
        }}
      </Formik>
    </div>
  );
};

export default FSForm;
