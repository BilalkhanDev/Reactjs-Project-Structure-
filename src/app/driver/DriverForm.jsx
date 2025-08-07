import React, { useState, useEffect } from "react";
import { Field, Label } from "components/fieldset";
import { Input } from "components/input";
import { Button } from "components/button";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from "components/spinner.jsx";
import DatePicker from "react-datepicker";
import { useNavigate, useParams } from "react-router-dom";
import driverService from "../driver/service/driver.service";

// Dummy Dropdown Data
const genders = ["Male","Female","Other"];
const serviceAreaOptions = ["Downtown", "Uptown", "St Pauls"];


// Validation Schema
const validationSchema = Yup.object({
  firstName: Yup.string().required("First Name is required"),
  lastName: Yup.string().required("Last Name is required"),
  contactNumber: Yup.string().required("Contact Number is required"),
  serviceArea: Yup.string().required("Service Area is required"),
  startDate: Yup.date().required("Start Date is required"),
  endDate: Yup.date().required("End  Date is required"),
  gender: Yup.string().required("Gender is required"),
  address: Yup.string().required("Address is required"),
  zipcode: Yup.string().required("Zipcode is required"),
  license: Yup.string().required("License is required"),
  email: Yup.string().required("Email is required"),
  garageAddress: Yup.string().required("Garage Address is required"),
});


const DriverForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
      firstName: "",
      lastName: "",
      gender: "",
      address: "",
      zipcode: "",
      startDate: "",
      endDate: "",
      license: "",
      email: "",
      contactNumber: "",
      serviceArea: "",
      garageAddress: "",
      status: "",
    });
    const [loading, setLoading] = useState(false);

    useEffect(() => {
      if (id) {
        setLoading(true);
        driverService.getDriverById(id)
          .then((res) => {
            setFormValues({
              firstName: res.firstName || "",
              lastName: res.lastName || "",
              gender: res.gender || "",
              address: res.address || "",
              contactNumber: res.contactNumber || "",
              startDate: res.startDate || "",
              endDate: res.endDate || "",
              license: res.license || "",
              email: res.email || "",
              serviceArea: res.serviceArea || "",
              zipcode: res.zipcode || "",
              garageAddress: res.garageAddress || "",
              status: res.status || "active",
            });
          })
          .finally(() => setLoading(false));
      }
    }, [id]);

      const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        firstName: values.firstName,
        lastName: values.lastName,
        gender: values.gender,
        addvaluess: values.addvaluess,
        address: values.address,
        contactNumber: values.contactNumber,
        startDate: values.startDate,
        endDate: values.endDate,
        license: values.license,
        email: values.email,
        serviceArea: values.serviceArea,
        zipcode: values.zipcode,
        garageAddress: values.garageAddress,
        status: values.status || "active",
      };

      console.log("Submitting Payload:", payload);

      try {
        if (formValues.id) {
          await driverService.updateDriverById(formValues.id, payload);
        } else {
          await driverService.createDriver(payload);
        }

        resetForm();
        navigate("/drivers");
      } catch (error) {
        console.error("Error submitting service data:", error.response?.data || error);
      }
    };



  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">
        {id ? "Edit" : "Add"}
      </h2>
      <Formik
        initialValues={formValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({ values, handleChange, setFieldValue, isSubmitting }) => (
          <Form className="grid grid-cols-2 gap-4">
            <Field>
              <Label>First Name</Label>
              <Input
                name="firstName"
                value={values.firstName}
                onChange={handleChange}
              />
              <ErrorMessage
                name="firstName"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Last Name</Label>
              <Input
                name="lastName"
                value={values.lastName}
                onChange={handleChange}
              />
              <ErrorMessage
                name="lastName"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Contact Number</Label>
              <Input
                name="contactNumber"
                value={values.contactNumber}
                onChange={handleChange}
              />
              <ErrorMessage
                name="contactNumber"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Email Address</Label>
              <Input
                name="email"
                value={values.email}
                onChange={handleChange}
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Address</Label>
              <Input
                name="address"
                value={values.address}
                onChange={handleChange}
              />
              <ErrorMessage
                name="address"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Gender</Label>
              <Select
                name="gender"
                value={values.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                {genders.map((gender) => (
                  <option key={gender} value={gender}>
                    {gender}
                  </option>
                ))}
              </Select>
              <ErrorMessage
                name="gender"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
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
            <Field>
              <Label>End Date</Label>
              <DatePicker
                selected={values.endDate}
                onChange={(date) => setFieldValue("endDate", date)}
                dateFormat="yyyy/MM/dd"
                placeholderText="Select end date"
                className="w-full  border border-zinc-950/10 hover:border-zinc-950/20 dark:border-white/10 dark:hover:border-white/20 p-2 before:absolute before:inset-px before:rounded-[calc(var(--radius-lg)-1px)] before:bg-white before:shadow-sm rounded-lg"
              />
              <ErrorMessage
                name="endDate"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Zipcode</Label>
              <Input
                name="zipcode"
                value={values.zipcode}
                onChange={handleChange}
              />
              <ErrorMessage
                name="zipcode"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>License</Label>
              <Input
                name="license"
                value={values.license}
                onChange={handleChange}
              />
              <ErrorMessage
                name="license"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Garage Address</Label>
              <Input
                name="garageAddress"
                value={values.garageAddress}
                onChange={handleChange}
              />
              <ErrorMessage
                name="garageAddress"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Service Area</Label>
              <Select
                name="serviceArea"
                value={values.serviceArea}
                onChange={handleChange}
              >
                <option value="">Select Service Area</option>
                {serviceAreaOptions.map((area) => (
                  <option key={area} value={area}>
                    {area}
                  </option>
                ))}
              </Select>
              <ErrorMessage
                name="serviceArea"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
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
        )}
      </Formik>
    </div>
  );
};

export default DriverForm;
