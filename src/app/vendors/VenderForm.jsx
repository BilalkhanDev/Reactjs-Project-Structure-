import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Checkbox, CheckboxField } from 'components/checkbox';
import Spinner from '../../theme/components/spinner';
import { useNavigate, useParams } from 'react-router';
import vendorService from './service/vendor.service';
import { Select } from '../../theme/components/select';
import GooglePlaceAutocomplete from "../common/GooglePlaceAutocomplete";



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
    classification: Yup.array().min(1, "Classification is required"),
    isActive: Yup.string().notRequired(),
});

export default function VendorForm() {
    const { id } = useParams;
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
        archived: '',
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
              license: res.license || "",
              classification: Array.isArray(res.classification) ? res.classification.flat() : [],
              archived: res.archived || "",
              isActive: res.isActive || "active",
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
        license: values.license,
        classification: values.classification,
        archived: values.archived,
        isActive: values.isActive || "active",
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
                        <Input
                        type="text"
                        name="labels"
                        value={values.labels}
                        onChange={handleChange}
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
                    {/* email */}
                    <div>
                    <Field>
                        <Label>Classification</Label>
                        <Input
                        type="text"
                        name="classification"
                        value={values.classification}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="classification"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    <div>
                        <Field>
                            <Label>Status</Label>
                            <Select
                            name="isActive"
                            value={values.isActive || ""} 
                            onChange={(e) => {
                                const selectedValue = e.target.value;
                                setFieldValue("isActive", selectedValue); 
                            }}
                            >
                            <option value="">-- Select Status --</option>
                            <option value="active">Active</option>
                            <option value="inactive">Inactive</option>
                            </Select>
                        </Field>
                    </div>
                </div>
                {/* <div>
                    <h2 className="text-2xl font-semibold py-6">Classification</h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Charging</div>
                            <div className='text-xs leading-4'>Charging Classification allows vendors to be listed on charging entries.</div>
                        </div>
                    </div>
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Fuel</div>
                            <div className='text-xs leading-4'>Fuel Classification allows vendors to be listed on Fuel entries.</div>
                        </div>
                    </div>
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Service</div>
                            <div className='text-xs leading-4'>Service Classification allows vendors to be listed on Service entries.</div>
                        </div>
                    </div>
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>FLeet</div>
                            <div className='text-xs leading-4'>Fleet Classification allows vendors to be listed on FLeet entries.</div>
                        </div>
                    </div>
                </div> */}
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




