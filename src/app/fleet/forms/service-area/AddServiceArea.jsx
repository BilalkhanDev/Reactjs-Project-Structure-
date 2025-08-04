import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Checkbox, CheckboxField } from 'components/checkbox';
import Spinner from '../../../../theme/components/spinner';
import { Select } from "components/select";



const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    phone: Yup.string().required('Phone Number is required'),
    website: Yup.string().required('Website is required'),
    labels: Yup.string().required('Labels is required'),
    address: Yup.string().required('Address is required'),
    city: Yup.string().required('City is required'),
    zipCode: Yup.string().required('Zipcode is required'),
    contactName: Yup.string().required('Contact Name is required'),
    phone: Yup.string().required('Phone Number is required'),
    email: Yup.string().required('Email is required'),
});

export default function AddServiceArea() {
    const [formValues, setFormValues] = useState({
        name: '',
        zipCode: '',
        status: '',
    });

    const handleSubmit = (values, { resetForm }) => {
        resetForm();
        console.log(values)
      };
      
    
  return (
      <>
        <Formik
          initialValues={formValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, isSubmitting, setFieldValue }) => (
            <Form>
                <div>
                    <h2 className="text-2xl font-semibold py-6">Service Area</h2>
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
                        <Label>Zip Code</Label>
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




