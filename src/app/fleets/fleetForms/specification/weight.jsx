import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field, Label } from '../../../../components/fieldset';
import { Input } from '../../../../components/input';
import { Button } from '../../../../components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import FleetService from "../../../../services/fleetService";
import * as Yup from 'yup';

export default function Weight({ initialData = {}, fleetId }) {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    curbWeight: '',
    grossRating: '',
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
      weight: {
        curbWeight: values.curbWeight,
        grossRating: values.grossRating,
      },
    };


    try {
      const resp=  await FleetService.addWeight(fleetId, payload);      
      setFormValues(values);
      resetForm({ values });
      navigate(`/fleets/${fleetId}`);
    } catch (error) {
      console.error("Error submitting weight data:", error);
    }
  };

  const validationSchema = Yup.object({
    curbWeight: Yup.string().required('Curb Weight is required'),
    grossRating: Yup.string().required('Gross Vehicle Weight Rating is required'),
  });

  return (
    <>
      <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Weight</h2>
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
              <div>
                <Field>
                  <Label>Curb Weight</Label>
                  <Input
                    type="text"
                    name="curbWeight"
                    value={values.curbWeight}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="curbWeight"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              <div>
                <Field>
                  <Label>Gross Vehicle Weight Rating</Label>
                  <Input
                    type="text"
                    name="grossRating"
                    value={values.grossRating}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="grossRating"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>
            </div>

            <div className="flex justify-end mt-6">
              <Button type="submit">Submit</Button>
            </div>
          </Form>
        )}
      </Formik>
    </>
  );
}
