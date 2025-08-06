import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useNavigate } from 'react-router';
import Spinner from '../../../../theme/components/spinner'
import specificationService from '../../service/specification.service';


const validationSchema = Yup.object({
  towingCapacity: Yup.string().required('Towing Capacity is required'),
  maxPayload: Yup.string().required('Max Payload is required'),
});

export default function PerformanceForm({ initialData = {}, fleetId }) {
  const navigate = useNavigate();
  
    const [formValues, setFormValues] = useState({
      towingCapacity: '',
        maxPayload: '',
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
      performance: {
        towingCapacity: values.towingCapacity,
        maxPayload: values.maxPayload,
      },
    };


    try {
      const resp=  await specificationService.updateSpecification(fleetId, payload);      
      setFormValues(values);
      resetForm();
      navigate(`/fleets/${fleetId}`, { state: { tabIndex: 1 } });
    } catch (error) {
      console.error("Error submitting performance data:", error);
    }
  };
    
    return (
    <>
        <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Performance</h2>
        </div>

        <Formik
        initialValues={formValues}
        validationSchema={validationSchema}
        onSubmit={handleSubmit}
        enableReinitialize
        >
        {({ values, handleChange, isSubmitting }) => (
            <Form>
            <div className="grid grid-cols-2 gap-4">
                {/* towing Capacity */}
                <div>   
                <Field>
                    <Label>Towing Capacity</Label>
                    <Input
                    type="text"
                    name="towingCapacity"
                    value={values.towingCapacity}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="towingCapacity"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
                </Field>
                </div>

                {/* max Payload */}
                <div>
                <Field>
                    <Label>Max Payload</Label>
                    <Input
                    type="text"
                    name="maxPayload"
                    value={values.maxPayload}
                    onChange={handleChange}
                    />
                    <ErrorMessage
                    name="maxPayload"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                    />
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
}
