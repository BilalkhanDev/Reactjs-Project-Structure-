import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Spinner from '../../../../theme/components/spinner'
import specificationService from '../../service/specification.service';


  const validationSchema = Yup.object({
    curbWeight: Yup.string().required('Curb Weight is required'),
    grossRating: Yup.string().required('Gross Vehicle Weight Rating is required'),
  });

export default function WeightForm({ initialData = {}, fleetId }) {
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
      const resp=  await specificationService.updateSpecification(fleetId, payload);      
      setFormValues(values);
      resetForm();
      navigate(`/fleets/${fleetId}`, { state: { tabIndex: 1 } });
    } catch (error) {
      console.error("Error submitting weight data:", error);
    }
  };


  return (
    <>
      <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Weight</h2>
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
