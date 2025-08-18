import React, { useState, useEffect } from "react";
import { Field, Label } from "components/fieldset";
import { Input } from "components/input";
import { Button } from "components/button";
import { Select } from "components/select";
import * as Yup from "yup";
import { Formik, Form, ErrorMessage } from "formik";
import Spinner from "components/spinner.jsx";
import { useNavigate, useParams } from "react-router-dom";
import fundingSourceService from "./service/fs.service";
import { allZones } from "../common/extras";
import GooglePlaceAutocomplete from "../common/GooglePlaceAutocomplete";
import { validateUSPhoneNumber } from "../common/validateUSPhoneNumber";
import { onlyNumbersAndSymbols } from "../common/validateUSPhoneNumber";

const validationSchema = Yup.object({
  title: Yup.string().required("Name is required"),
  contactNumber: Yup.string()
    .required("Contact Number is required")
    .test("is-valid-contact", function (value) {
      const { isValid, error } = validateUSPhoneNumber(value);
      return isValid || this.createError({ message: error });
    }),

  phoneNumber: Yup.string()
    .required("Phone Number is required")
    .test("is-valid-phone", function (value) {
      const { isValid, error } = validateUSPhoneNumber(value);
      return isValid || this.createError({ message: error });
    }),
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

  timeZone: Yup.string().required("Time Zone is required"),
  email: Yup.string().required("Email Address is required"),
  isActive: Yup.string().required("Status is required"),
});

const FundingSourceForm = () => {
  const { fsId } = useParams();
  const navigate = useNavigate();
  const [formValues, setFormValues] = useState({
    title: "",
    contactNumber: "",
    phoneNumber: "",
    address: {
      name: "",
      coords: [],
      city: "",
      state: "",
      zipCode: "",
    },
    timeZone: "",
    email: "",
    isActive: "",
  });

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchFundingSource = async () => {
      if (fsId) {
        setLoading(true);
        try {
          const resp = await fundingSourceService.getFundingSourceById(fsId);
          const data = resp;
          if (data) {
            setFormValues({
              title: data.title || "",
              contactNumber: data.contactNumber || "",
              phoneNumber: data.phoneNumber || "",
              address: {
                name: data.address?.name || "",
                coords: data.address?.coords || [],
                city: data.address?.city || "",
                state: data.address?.state || "",
                zipCode: data.address?.zipCode || "",
              },
              timeZone: data.timeZone || "",
              email: data.email || "",
              isActive: data.isActive ? "true" : "false",
            });
          }
        } catch (error) {
          console.error("Failed to fetch Funding Source:", error);
        } finally {
          setLoading(false);
        }
      }
    };

    fetchFundingSource();
  }, [fsId]);

  const handlePlaceSelect = (
    place,
    setFieldValue,
    setFieldError,
    setFieldTouched
  ) => {
    const googlePlace = place.raw || place; // fall back to raw if available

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
      components.find((c) => c.types.includes("postal_code"))?.long_name || "";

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

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      contactNumber: values.contactNumber,
      phoneNumber: values.phoneNumber,
      timeZone: values.timeZone,
      email: values.email,
      isActive: values.isActive === "true",
      address: {
        name: values.address.name,
        coords: values.address.coords,
        city: values.address.city,
        state: values.address.state,
        zipCode: values.address.zipCode,
      },
    };

    try {
      if (fsId) {
        await fundingSourceService.updateFundingSource(fsId, payload);
        console.log("Funding Source Updated Successfully");
      } else {
        await fundingSourceService.addFundingSource(payload);
        console.log("Funding Source Created Successfully");
      }
      resetForm();
      navigate("/fundingSource");
    } catch (error) {
      console.error("Error submitting Funding Source data:", error);
    }
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">{fsId ? "Edit" : "Add"}</h2>
      {loading ? (
        <Spinner size="lg" variant="primary" />
      ) : (
        <Formik
          enableReinitialize
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({
            values,
            errors,
            touched,
            handleChange,
            setFieldValue,
            isSubmitting,
            setFieldError,
            setFieldTouched,
          }) => (
            <Form className="grid grid-cols-2 gap-4">
              <Field>
                <Label>Name</Label>
                <Input
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>

              <Field>
                <Label>Contact Number</Label>
                <Input
                  name="contactNumber"
                  value={values.contactNumber}
                  onChange={(e) => {
                    e.target.value = onlyNumbersAndSymbols(e.target.value);
                    handleChange(e);
                  }}
                />
                <ErrorMessage
                  name="contactNumber"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>

              <Field>
                <Label>Phone Number</Label>
                <Input
                  name="phoneNumber"
                  value={values.phoneNumber}
                  onChange={(e) => {
                    e.target.value = onlyNumbersAndSymbols(e.target.value);
                    handleChange(e);
                  }}
                />
                <ErrorMessage
                  name="phoneNumber"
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
                          // Reset coords when typing so Yup can catch invalid input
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
                          // Show correct error based on empty or invalid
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
                <Label>Time Zone</Label>
                <Select
                  name="timeZone"
                  value={values.timeZone}
                  onChange={handleChange}
                >
                  <option value="">Select Time Zone</option>
                  {allZones.map((zone) => (
                    <option key={zone} value={zone}>
                      {zone}
                    </option>
                  ))}
                </Select>
                <ErrorMessage
                  name="timeZone"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>

              <Field>
                <Label>Status</Label>
                <Select
                  name="isActive"
                  value={values.isActive}
                  onChange={handleChange}
                >
                  <option value="">Select Status</option>
                  <option value="true">Active</option>
                  <option value="false">Inactive</option>
                </Select>
                <ErrorMessage
                  name="isActive"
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
      )}
    </div>
  );
};

export default FundingSourceForm;
