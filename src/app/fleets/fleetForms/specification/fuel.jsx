import React, { useEffect, useState } from 'react';
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from "react-router";
import FleetService from "../../../../services/fleetService";

export default function Fuel({ initialData = {}, fleetId }) {
    const navigate = useNavigate();

    const [formValues, setFormValues] = useState({
      quality: '',
      primary_tank_capacity: '',
      secondary_tank_capacity: '',
      fuelEconomy: {
        epa_city: 0 ,
        epa_highway: 0 ,
        epa_combined: 0 
      },
      oilCapacity: 0
    });
    
    useEffect(() => {
      if (initialData) {
        setFormValues(prev => {
          const isSame = JSON.stringify(prev) === JSON.stringify(initialData);
          return isSame ? prev : initialData;
        });
      }
    }, [initialData]);

    const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        fuel: {
          quality: values.quality,
          primary_tank_capacity: values.primary_tank_capacity,
          secondary_tank_capacity: values.secondary_tank_capacity,
          fuelEconomy: {
            epa_city: values.epa_city ,
            epa_highway: values.epa_highway,
            epa_combined: values.epa_combined 
          },
          oilCapacity: values.oilCapacity
        },
      };


      try {
        const resp=  await FleetService.addFuelAndOil(fleetId, payload);      
        setFormValues(values);
        resetForm({ values });
        navigate(`/fleets/${fleetId}`);
      } catch (error) {
        console.error("Error submitting fuel data:", error);
      }
    };

    const validationSchema = Yup.object({
      quality: Yup.string().required('Fuel quality is required'),
      primary_tank_capacity: Yup.string().required('Primary tank capacity is required'),
    });
    
  return (
      <>
        <div>
          <h2 className="text-2xl font-semibold pb-6 pt-6">Fuel</h2>
        </div>
  
        <Formik
          initialValues={formValues}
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
                      name="quality"
                      value={values.quality}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="quality"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
  
                {/* Fuel Tank 1 capacity */}
                <div>
                  <Field>
                    <Label>Primary Tank Capacity</Label>
                    <Input
                      type="text"
                      name="primary_tank_capacity"
                      value={values.primary_tank_capacity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="primary_tank_capacity"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>
  
                {/* Fuel Tank 2 capacity */}
                <div>
                  <Field>
                    <Label>Secondary Tank Capacity</Label>
                    <Input
                      type="text"
                      name="secondary_tank_capacity"
                      value={values.secondary_tank_capacity}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="secondary_tank_capacity"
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
                      name="epa_city"
                      value={values.epa_city}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epa_city"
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
                      name="epa_highway"
                      value={values.epa_highway}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epa_highway"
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
                      name="epa_combined"
                      value={values.epa_combined}
                      onChange={handleChange}
                    />
                    <ErrorMessage
                      name="epa_combined"
                      component="div"
                      className="text-red-500 text-xs mt-1"
                    />
                  </Field>
                </div>

                </div>
              {/* form fields as before */}
            <div className="flex justify-end mt-6">
              <Button type="submit">Submit</Button>
            </div>
            </Form>
          )}
        </Formik>
      </>
    );
}



