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
import GooglePlaceAutocomplete from "../common/GooglePlaceAutocomplete";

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
  address: Yup.object({
    name: Yup.string().required("Address is required"),
    coords: Yup.array()
      .of(Yup.number())
      .min(2, "Invalid address")
      .when("name", {
        is: (name) => name && name.trim() !== "",
        then: (schema) => schema.required("Invalid address"),
        otherwise: (schema) => schema.notRequired(),
      }),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    zipCode: Yup.string().required("Zipcode is required"),
  }),
  license: Yup.string().required("License is required"),
  email: Yup.string().required("Email is required"),
   garageAddress: Yup.object({
    name: Yup.string().required("Address is required"),
    coords: Yup.array()
      .of(Yup.number())
      .min(2, "Invalid address")
      .when("name", {
        is: (name) => name && name.trim() !== "",
        then: (schema) => schema.required("Invalid address"),
        otherwise: (schema) => schema.notRequired()
      }),
    city: Yup.string().required("City is required"),
    state: Yup.string().required("State is required"),
    zipCode: Yup.string().required("Zipcode is required"),
  }),
});


const DriverForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
      firstName: "",
      lastName: "",
      gender: "",
      address: {
      name: "",
      coords: [],
      city: "",
      state: "",
      zipCode: "",
    },
      startDate: "",
      endDate: "",
      license: "",
      email: "",
      contactNumber: "",
      serviceArea: "",
       garageAddress: {
      name: "",
      coords: [],
      city: "",
      state: "",
      zipCode: "",
    },
      //isActive: "",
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
               address: {
                name: res.address?.name || "",
                coords: res.address?.coords || [],
                city: res.address?.city || "",
                state: res.address?.state || "",
                zipCode: res.address?.zipCode || "",
              },
              contactNumber: res.contactNumber || "",
              startDate: res.startDate || "",
              endDate: res.endDate || "",
              license: res.license || "",
              email: res.email || "",
              serviceArea: res.serviceArea || "",
              zipcode: res.zipcode || "",
             garageAddress: {
                name: res.garageAddress?.name || "",
                coords: res.garageAddress?.coords || [],
                city: res.garageAddress?.city || "",
                state: res.garageAddress?.state || "",
                zipCode: res.garageAddress?.zipCode || "",
              },
              //isActive: res.isActive || "active",
            });
          })
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handlePlaceSelect = (
      place,
      setFieldValue,
      setFieldError,
      setFieldTouched
    ) => {
      const googlePlace = place.raw || place;

      if (!googlePlace || !googlePlace.formatted_address) {
        console.warn("⚠ No place or formatted_address found");
        return;
      }

      const components = googlePlace.address_components || [];

      const city =
        components.find((c) => c.types.includes("locality"))?.long_name ||
        components.find((c) => c.types.includes("administrative_area_level_2"))
          ?.long_name ||
        components.find((c) => c.types.includes("sublocality"))?.long_name ||
        "";

      const state =
        components.find((c) => c.types.includes("administrative_area_level_1"))
          ?.short_name || "";

      const zip =
        components.find((c) => c.types.includes("postal_code"))?.long_name ||
        "";

      // Set values
      setFieldValue("address.name", googlePlace.formatted_address);
      setFieldValue("address.city", city);
      setFieldValue("address.state", state);
      setFieldValue("address.zipCode", zip);

      if (googlePlace.geometry?.location) {
        const coords = [
          googlePlace.geometry.location.lat(),
          googlePlace.geometry.location.lng(),
        ];
        setFieldValue("address.coords", coords);
      } else {
        setFieldValue("address.coords", []);
      }

      // Clear errors
      if (setFieldError) {
        setFieldError("address.coords", "");
        setFieldError("address.name", "");
        setFieldError("address.city", "");
        setFieldError("address.state", "");
        setFieldError("address.zipCode", "");
      }

      // Reset touched state
      if (setFieldTouched) {
        setFieldTouched("address.name", false);
        setFieldTouched("address.coords", false);
        setFieldTouched("address.city", false);
        setFieldTouched("address.state", false);
        setFieldTouched("address.zipCode", false);
      }
    };

     const handleGaragePlaceSelect = (
      place,
      setFieldValue,
      setFieldError,
      setFieldTouched
    ) => {
      const googlePlace = place.raw || place;

      if (!googlePlace || !googlePlace.formatted_address) {
        console.warn("⚠ No place or formatted_address found");
        return;
      }

      const components = googlePlace.address_components || [];

      const city =
        components.find((c) => c.types.includes("locality"))?.long_name ||
        components.find((c) => c.types.includes("administrative_area_level_2"))
          ?.long_name ||
        components.find((c) => c.types.includes("sublocality"))?.long_name ||
        "";

      const state =
        components.find((c) => c.types.includes("administrative_area_level_1"))
          ?.short_name || "";

      const zip =
        components.find((c) => c.types.includes("postal_code"))?.long_name ||
        "";

      // Set values
      setFieldValue("garageAddress.name", googlePlace.formatted_address);
      setFieldValue("garageAddress.city", city);
      setFieldValue("garageAddress.state", state);
      setFieldValue("garageAddress.zipCode", zip);

      if (googlePlace.geometry?.location) {
        const coords = [
          googlePlace.geometry.location.lat(),
          googlePlace.geometry.location.lng(),
        ];
        setFieldValue("garageAddress.coords", coords);
      } else {
        setFieldValue("garageAddress.coords", []);
      }

      // Clear errors
      if (setFieldError) {
        setFieldError("garageAddress.coords", "");
        setFieldError("garageAddress.name", "");
        setFieldError("garageAddress.city", "");
        setFieldError("garageAddress.state", "");
        setFieldError("garageAddress.zipCode", "");
      }

      // Reset touched state
      if (setFieldTouched) {
        setFieldTouched("garageAddress.name", false);
        setFieldTouched("garageAddress.coords", false);
        setFieldTouched("garageAddress.city", false);
        setFieldTouched("garageAddress.state", false);
        setFieldTouched("garageAddress.zipCode", false);
      }
    };

      const handleSubmit = async (values, { resetForm }) => {
        console.log("values",values)
        const payload = {
          firstName: values.firstName,
          lastName: values.lastName,
          gender: values.gender,
          address: {
            name: values.address?.name || "",
            coords: values.address?.coords || [],
            city: values.address?.city || "",
            state: values.address?.state || "",
            zipCode: values.address?.zipCode || "",
          },
          contactNumber: values.contactNumber,
          startDate: values.startDate,
          endDate: values.endDate,
          license: values.license,
          email: values.email,
          serviceArea: values.serviceArea,
          zipcode: values.zipcode,
          garageAddress: {
            name: values.garageAddress?.name || "",
            coords: values.garageAddress?.coords || [],
            city: values.garageAddress?.city || "",
            state: values.garageAddress?.state || "",
            zipCode: values.garageAddress?.zipCode || "",
          },
          //isActive: values.isActive || "active",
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
          console.error(
            "Error submitting service data:",
            error.response?.data || error
          );
        }
      };



  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{id ? "Edit" : "Add"}</h2>
      <Formik
        initialValues={formValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
      >
        {({
          values,
          errors,
          touched,
          handleChange,
          setFieldValue,
          setFieldError,
          setFieldTouched,
          isSubmitting,
        }) => (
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
              <div className="w-full">
                <div className="relative">
                  <div className="shadow-sm border border-gray-300 rounded-md">
                    <GooglePlaceAutocomplete
                      value={values.address.name}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFieldValue("address.name", value);
                        setFieldValue("address.coords", []);
                        setFieldValue("address.city", "");
                        setFieldValue("address.state", "");
                        setFieldValue("address.zipCode", "");
                      }}
                      onPlaceSelect={(place) => {
                        handlePlaceSelect(
                          place,
                          setFieldValue,
                          setFieldError,
                          setFieldTouched
                        );
                      }}
                      onInvalidAddress={(value) => {
                        setFieldValue("address.name", value);
                        setFieldValue("address.coords", []);
                        setFieldValue("address.city", "");
                        setFieldValue("address.state", "");
                        setFieldValue("address.zipCode", "");
                        setFieldError(
                          "address.coords",
                          value.trim()
                            ? "Invalid address"
                            : "Address is required"
                        );
                      }}
                      placeholder="Search Address"
                      className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              {errors.address?.name && touched.address?.name ? (
                <ErrorMessage
                  name="address.name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              ) : errors.address?.coords && touched.address?.coords ? (
                <ErrorMessage
                  name="address.coords"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              ) : null}
            </Field>
            <Field>
              <Label>City</Label>
              <Input
                name="address.city"
                value={values.address.city}
                onChange={handleChange}
              />
              <ErrorMessage
                name="address.city"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>State</Label>
              <Input
                name="address.state"
                value={values.address.state}
                onChange={handleChange}
              />
              <ErrorMessage
                name="address.state"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Zipcode</Label>
              <Input
                name="address.zipCode"
                value={values.address.zipCode}
                onChange={handleChange}
              />
              <ErrorMessage
                name="address.zipCode"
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
              <Label> Garage Address</Label>
              <div className="w-full">
                <div className="relative">
                  <div className="shadow-sm border border-gray-300 rounded-md">
                    <GooglePlaceAutocomplete
                      value={values.garageAddress.name}
                      onChange={(e) => {
                        const value = e.target.value;
                        setFieldValue("garageAddress.name", value);
                        setFieldValue("garageAddress.coords", []);
                        setFieldValue("garageAddress.city", "");
                        setFieldValue("garageAddress.state", "");
                        setFieldValue("garageAddress.zipCode", "");
                      }}
                      onPlaceSelect={(place) => {
                        handleGaragePlaceSelect(
                          place,
                          setFieldValue,
                          setFieldError,
                          setFieldTouched
                        );
                      }}
                      onInvalidAddress={(value) => {
                        setFieldValue("garageAddress.name", value);
                        setFieldValue("garageAddress.coords", []);
                        setFieldValue("garageAddress.city", "");
                        setFieldValue("garageAddress.state", "");
                        setFieldValue("garageAddress.zipCode", "");
                        setFieldError(
                          "garageAddress.coords",
                          value.trim()
                            ? "Invalid garageAddress"
                            : "garageAddress is required"
                        );
                      }}
                      placeholder="Search garageAddress"
                      className="w-full px-3 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>
              {errors.garageAddress?.name && touched.garageAddress?.name ? (
                <ErrorMessage
                  name="garageAddress.name"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              ) : errors.garageAddress?.coords && touched.garageAddress?.coords ? (
                <ErrorMessage
                  name="garageAddress.coords"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              ) : null}
            </Field>
            <Field>
              <Label>City</Label>
              <Input
                name="garageAddress.city"
                value={values.garageAddress.city}
                onChange={handleChange}
              />
              <ErrorMessage
                name="garageAddress.city"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>State</Label>
              <Input
                name="garageAddress.state"
                value={values.garageAddress.state}
                onChange={handleChange}
              />
              <ErrorMessage
                name="garageAddress.state"
                component="div"
                className="text-red-500 text-xs mt-1"
              />
            </Field>
            <Field>
              <Label>Zipcode</Label>
              <Input
                name="garageAddress.zipCode"
                value={values.garageAddress.zipCode}
                onChange={handleChange}
              />
              <ErrorMessage
                name="garageAddress.zipCode"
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
