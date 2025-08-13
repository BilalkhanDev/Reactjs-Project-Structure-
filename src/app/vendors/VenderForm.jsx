import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage, FieldArray } from 'formik';
import * as Yup from 'yup';
import { Checkbox, CheckboxField } from 'components/checkbox';
import Spinner from '../../theme/components/spinner';
import { useNavigate, useParams } from 'react-router';
import vendorService from './service/vendor.service';
import { Select } from '../../theme/components/select';
import GooglePlaceAutocomplete from "../common/GooglePlaceAutocomplete";
import { labelOptions } from '../../constant';
import MultiSelect from "components/multi-select";
import {CLASSIFICATION_OPTIONS}from "../../constant/options/index";


const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    phone: Yup.string().required('Phone Number is required'),
    website: Yup.string().required('Website is required'),
    labels: Yup.array().min(1, "Labels is required"),
     address: Yup.object({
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
    }),
    contactName: Yup.string().required('Contact Name is required'),
    contactPhone: Yup.string().required('Contact Phone is required'),
    email: Yup.string().required('Email is required'),
    classification: Yup.array().min(1, "Select at least one classification"),
    isActive: Yup.string().notRequired(),
});

export default function VendorForm() {
    const  {id} = useParams();
    console.log("id",id)
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formValues, setFormValues] = useState({
        name: '',
        phone: '',
        website: '',
        labels: [],
        address: {
            name: '',
            coords: [],
            city: '',
            state: '',
        },
        contactName:'',
        contactPhone: '',
        email: '',
        classification: [],
        isActive: '',
    });

    useEffect(() => {
      if (id) {
        setLoading(true);
        vendorService.getVendorById(id)
          .then((res) => {
            setFormValues({
              name: res.name || "",
              phone: res.phone || "",
              website: res.website || "",
              labels: res.labels || [],
              address: {
                name: res.address?.name || "",
                coords: res.address?.coords || [],
                city: res.address?.city || "",
                state: res.address?.state || "",
            },
              contactName: res.contactName || "",
              contactPhone: res.contactPhone || "",
              email: res.email || "",
              classification: Array.isArray(res.classification) ? res.classification.flat() : [],
              isActive: res.isActive ? 'active' : 'inactive',
            });
          })
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        name: values.name,
        phone: values.phone,
        website: values.website,
        labels: values.labels,
        address: {
            name: values.address?.name,
            coords: values.address?.coords,
            city: values.address?.city,
            state: values.address?.state,
        },
        contactName: values.contactName,
        contactPhone: values.contactPhone,
        email: values.email,
        classification: values.classification,
        isActive: values.isActive === "active",
      };

      console.log("Submitting Payload:", payload);

      try {
        if (id) {
          await vendorService.updateVendorById(id, payload);
        } else {
          await vendorService.createVendor(payload);
        }

        resetForm();
        navigate("/vendors");
      } catch (error) {
        console.error("Error submitting service data:", error.response?.data || error);
      }
    };

    const handlePlaceSelect = (place, setFieldValue, setFieldError, setFieldTouched) => {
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

  
    if (setFieldError) {
        setFieldError("address.coords", "");
        setFieldError("address.name", "");
        setFieldError("address.city", "");
        setFieldError("address.state", "");
        setFieldError("address.zipCode", "");
    }

    
    if (setFieldTouched) {
    setFieldTouched("address.name", false);
    setFieldTouched("address.coords", false);
    setFieldTouched("address.city", false);
    setFieldTouched("address.state", false);
    setFieldTouched("address.zipCode", false);
    }

};
      
    
  return (
      <>
        <Formik
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, handleChange, isSubmitting, setFieldValue, setFieldTouched, setFieldError, errors, touched }) => (
            <Form>
                <div>
                    <h2 className="text-2xl font-semibold py-6">
                        {id ? "Edit" : "Add"}
                    </h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {/* name */}
                    <div>   
                    <Field>
                        <Label>Name</Label>
                        <Input
                        type="text"
                        name="name"
                        value={values.name}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="name"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
    
                    {/* phone */}
                    <div>
                    <Field>
                        <Label>Phone</Label>
                        <Input
                        type="text"
                        name="phone"
                        value={values.phone}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="phone"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
    
                    {/* website */}
                    <div>
                    <Field>
                        <Label>Website</Label>
                        <Input
                        type="text"
                        name="website"
                        value={values.website}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="website"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* labels */}
                    <div>
                    <Field>
                        <Label>Labels</Label>
                        <MultiSelect
                        name="labels"
                        options={labelOptions}
                        value={labelOptions.filter((opt) => values?.labels?.includes(opt.value))}
                        onChange={(selected) => {
                            const selectedValues = selected?.map((opt) => opt.value) || [];
                            setFieldValue("labels", selectedValues);
                        }}
                        placeholder="--Select Label(s)--"
                        />
                        <ErrorMessage
                        name="labels"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* address */}
                    <div>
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
                                className="w-full px-2 py-2 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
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
                    </div>
                    {/* city */}
                    <div>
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
                    </div>
                    {/* state province */}
                    <div>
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
                    </div>
                </div>
                <div>
                    <h2 className="text-2xl font-semibold py-6">Contact Person</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    {/* contact name */}
                    <div>
                    <Field>
                        <Label>Contact Name</Label>
                        <Input
                        type="text"
                        name="contactName"
                        value={values.contactName}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="contactName"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* phone */}
                    <div>
                    <Field>
                        <Label>Contact Phone</Label>
                        <Input
                        type="text"
                        name="contactPhone"
                        value={values.contactPhone}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="contactPhone"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* email */}
                    <div>
                    <Field>
                        <Label>Email</Label>
                        <Input
                        type="text"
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
                    </div>
                    <div>
                        <Field>
                            <Label className="font-medium mb-1 block">Status</Label>
                            <Select
                            name="isActive"
                            value={values.isActive || ""}
                            onChange={(e) => setFieldValue("isActive", e.target.value)}
                            >
                            <option value="">-- Select Status --</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            </Select>
                            <ErrorMessage
                            name="isActive"
                            component="div"
                            className="text-red-500 text-xs mt-1"
                            />
                        </Field>
                    </div>
                </div>
                <div>
                    <div>
                        <h2 className="text-2xl font-semibold py-6">Classification</h2>
                    </div>
                    <FieldArray
                        name="classification"
                        render={(arrayHelpers) => (
                        <div className="grid grid-cols-1 gap-4">
                            {CLASSIFICATION_OPTIONS.map(({ label, description }) => {
                            const checked = Array.isArray(values.classification)
                                ? values.classification.includes(label)
                                : false;

                            return (
                                <label key={label} className="flex items-start gap-2">
                                {/* Keep your visual wrapper, use native input for reliability */}
                                <CheckboxField>
                                    <input
                                    type="checkbox"
                                    name="classification"
                                    value={label}
                                    checked={checked}
                                    onChange={(e) => {
                                        if (e.target.checked) arrayHelpers.push(label);
                                        else {
                                        const idx = values.classification.indexOf(label);
                                        if (idx > -1) arrayHelpers.remove(idx);
                                        }
                                    }}
                                    />
                                </CheckboxField>

                                <div>
                                    <div className="font-semibold">{label}</div>
                                    <div className="text-xs leading-4">{description}</div>
                                </div>
                                </label>
                            );
                            })}
                        </div>
                        )}
                    />
                    <ErrorMessage
                        name="classification"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </div>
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
      </>
    );
};




