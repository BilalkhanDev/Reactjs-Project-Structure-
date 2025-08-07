import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Checkbox, CheckboxField } from 'components/checkbox';
import Spinner from '../../theme/components/spinner';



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

export default function VendorForm() {
    const [formValues, setFormValues] = useState({
        name: '',
        phone: '',
        website: '',
        labels: '',
        address: '',
        addressLine2:'',
        city: '',
        zipCode: '',
        notes: '',
        contactName: '',
        contactPhone: '',
        email: '',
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
          {({ values, handleChange, isSubmitting }) => (
            <Form>
                <div>
                    <h2 className="text-2xl font-semibold py-6">Details</h2>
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
                    </div>
                    {/* address line 2 */}
                    <div>
                    <Field>
                        <Label>Address Line 2</Label>
                        <Input
                        type="text"
                        name="addressLine2"
                        value={values.addressLine2}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="addressLine2"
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
                        name="city"
                        value={values.city}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="city"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* state province */}
                    <div>
                    <Field>
                        <Label>State/Province/Region</Label>
                        <Input
                        type="text"
                        name="zipCode"
                        value={values.zipCode}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="zipCode"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* zipcode postal  */}
                    <div>
                    <Field>
                        <Label>Zip/Postal Code</Label>
                        <Input
                        type="text"
                        name="zipCode"
                        value={values.zipCode}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="zipCode"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                    {/* Country  */}
                    <div>
                    <Field>
                        <Label>Country</Label>
                        <Input
                        type="text"
                        name="country"
                        value={values.country}
                        onChange={handleChange}
                        />
                        <ErrorMessage
                        name="country"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                        />
                    </Field>
                    </div>
                </div>
                {/* Notes */}
                <div className='mt-6'>
                  <Field>
                    <Label>Notes</Label>
                    <Input
                      type="text"
                      name="oilCapacity"
                      value={values.oilCapacity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="oilCapacity"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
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
                </div>
                <div>
                    <h2 className="text-2xl font-semibold py-6">Classification</h2>
                </div>
                <div className="grid grid-cols-1 gap-4">
                    {/* chrging */}
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Charging</div>
                            <div className='text-xs leading-4'>Charging Classification allows vendors to be listed on charging entries.</div>
                        </div>
                    </div>
                    {/* Fuel */}
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Fuel</div>
                            <div className='text-xs leading-4'>Fuel Classification allows vendors to be listed on Fuel entries.</div>
                        </div>
                    </div>
                    {/* Service */}
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>Service</div>
                            <div className='text-xs leading-4'>Service Classification allows vendors to be listed on Service entries.</div>
                        </div>
                    </div>
                    {/* Fleet */}
                    <div className='flex items-start gap-2'>
                        <CheckboxField>
                            <Checkbox name="discoverability" value="show_on_events_page" />
                        </CheckboxField>
                        <div>
                            <div className='font-semibold'>FLeet</div>
                            <div className='text-xs leading-4'>Fleet Classification allows vendors to be listed on FLeet entries.</div>
                        </div>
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




