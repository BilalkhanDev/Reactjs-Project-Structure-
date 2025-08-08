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



const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    phone: Yup.string().required('Phone Number is required'),
    website: Yup.string().required('Website is required'),
    labels: Yup.string().required('Labels is required'),
    address: Yup.string().notRequired(),
    contactName: Yup.string().required('Contact Name is required'),
    contactPhone: Yup.string().required('Contact Phone is required'),
    email: Yup.string().required('Email is required'),
    classification: Yup.string().notRequired(),
    archived: Yup.string().notRequired(),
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
        labels: '',
        address: {
            name: '',
            coords: '',
            city: '',
            state: '',
        },
        contactName:'',
        contactPhone: '',
        email: '',
        classification: '',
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
              address: {
                name: res.address?.name || "",
                coords: res.address?.coords || "",
                city: res.address?.city || "",
                state: res.address?.state || "",
            },
              contactName: res.contactName || "",
              contactPhone: res.contactPhone || "",
              email: res.email || "",
              license: res.license || "",
              email: res.email || "",
              classification: res.classification || "",
              archived: res.archived || "",
              isActive: res.isActive || "active",
            });
          })
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        name: values.name || "",
        phone: values.phone || "",
        website: values.website || "",
            address: {
            name: values.address?.name || "",
            coords: values.address?.coords || "",
            city: values.address?.city || "",
            state: values.address?.state || "",
        },
        contactName: values.contactName || "",
        contactPhone: values.contactPhone || "",
        email: values.email || "",
        license: values.license || "",
        email: values.email || "",
        classification: values.classification || "",
        archived: values.archived || "",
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
      
    
  return (
      <>
        <Formik
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize
        >
          {({ values, handleChange, isSubmitting, setFieldValue }) => (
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
                        <Input
                        type="text"
                        name="address.name"
                        value={values.address.name}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="address.name"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* city */}
                    <div>
                    <Field>
                        <Label>City</Label>
                        <Input
                        type="text"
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
                        type="text"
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
                    {/* email */}
                    <div>
                    <Field>
                        <Label>Archived</Label>
                        <Input
                        type="text"
                        name="archived"
                        value={values.archived}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="archived"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    <div>
                        <Field>
                            <Label>Status</Label>
                            <Select
                            name="status"
                            value={values.status || ""} 
                            onChange={(e) => {
                                const selectedValue = e.target.value;
                                setFieldValue("status", selectedValue); 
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




