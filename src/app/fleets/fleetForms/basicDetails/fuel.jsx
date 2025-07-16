import React from "react";
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';

export default function Fuel({ isEdit = false, initialData = {}, onClose }) {

    const initialValues = {
        fuelQuality: initialData?.fuelQuality || '',
        fuelTank1Capacity: initialData?.fuelTank1Capacity || '',
        fuelTank2Capacity: initialData?.fuelTank2Capacity || '',
        oilCapacity: initialData?.oilCapacity || '',
        epaCity: initialData?.epaCity || '',
        epaHighway: initialData?.epaHighway || '',
        epaCombined: initialData?.epaCombined || '',
      };
    
      const handleSubmit = (values, { resetForm }) => {
      console.log("Submitted:", values);
      resetForm();
      onClose?.(); 
    };

    const validationSchema = Yup.object({
      fuelQuality: Yup.string().required('Fuel Quality is required'),
      fuelTank1Capacity: Yup.string().required('Fuel Tank 1 Capacity is required'),
      fuelTank2Capacity: Yup.string().required('Fuel Tank 2 Capacity is required'),
      oilCapacity: Yup.string().required('Oil Capacity is required'),
      epaCity: Yup.string().required('EPA City is required'),
      epaHighway: Yup.string().required('EPA Highway is required'),
      epaCombined: Yup.string().required('EPA Combined is required'),
    });
    
  return (
      <>
        <div>
          <h2 className="text-2xl font-semibold pb-6 pt-6">Fuel</h2>
        </div>
  
        <Formik
          initialValues={initialValues}
          validationSchema={validationSchema}
          onSubmit={handleSubmit}
          enableReinitialize={true}
        >
          {({ values, handleChange }) => (
            <Form>
              <div className="grid grid-cols-2 gap-4">
                {/* Fuel quality */}
                <div>   
                  <Field>
                    <Label>Fuel Quality</Label>
                    <Input
                      type="text"
                      name="fuelQuality"
                      value={values.fuelQuality}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="fuelQuality"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
  
                {/* Fuel Tank 1 capacity */}
                <div>
                  <Field>
                    <Label>Fuel Tank 1 Capacity</Label>
                    <Input
                      type="text"
                      name="fuelTank1Capacity"
                      value={values.fuelTank1Capacity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="fuelTank1Capacity"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
  
                {/* Fuel Tank 2 capacity */}
                <div>
                  <Field>
                    <Label>Fuel Tank 2 Capacity</Label>
                    <Input
                      type="text"
                      name="fuelTank2Capacity"
                      value={values.fuelTank2Capacity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="fuelTank2Capacity"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
              </div>
                <div>
                    <h2 className="text-2xl font-semibold py-6">Oil</h2>
                </div>
                {/* oil */}
                <div>
                  <Field>
                    <Label>Oil Capacity</Label>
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
                    <h2 className="text-2xl font-semibold py-6">Fuel Economy</h2>
                </div>
                <div className="grid grid-cols-2 gap-4">
                {/* epa city */}
                <div>
                  <Field>
                    <Label>EPA City</Label>
                    <Input
                      type="text"
                      name="epaCity"
                      value={values.epaCity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epaCity"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
                {/* epa highway */}
                <div>
                  <Field>
                    <Label>EPA Highway</Label>
                    <Input
                      type="text"
                      name="epaHighway"
                      value={values.epaHighway}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epaHighway"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
                {/* epa combined */}
                <div>
                  <Field>
                    <Label>EPA Combined</Label>
                    <Input
                      type="text"
                      name="epaCombined"
                      value={values.epaCombined}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epaCombined"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>

                </div>
              {/* form fields as before */}
            <div className="flex justify-end mt-6">
              <Button type="submit">{isEdit ? "Update" : "Submit"}</Button>
            </div>
            </Form>
          )}
        </Formik>
      </>
    );
}


