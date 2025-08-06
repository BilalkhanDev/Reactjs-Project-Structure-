import React , { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input.jsx';
import { Button } from 'components/button.jsx';
import { Select } from "components/select.jsx";
import { Formik, Form, ErrorMessage } from 'formik';
import { capitalize } from 'utils/stringUtlis.js';
import * as Yup from 'yup';
import { transmissionTypes } from '../../../../constant/index.js';
import Spinner from '../../../../theme/components/spinner.jsx'
import specificationService from '../../service/specification.service.js';



const validationSchema = Yup.object({
  transmissionSummary: Yup.string().required('Transmission Summary is required'),
  transmissionBrand: Yup.string().required('Transmission Brand is required'),
  transmissionType: Yup.string().required('Transmission Type is required'),
  transmissionGears: Yup.string().required('Transmission Gears are required'),
});

const TransmissionForm = ({  initialData = {}, fleetId }) => {
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    transmissionSummary: '',
    transmissionBrand:  '',
    transmissionType:  '',
    transmissionGears: '',
  });

  const isEditMode = !!(initialData && (initialData.transmissionSummary || initialData.transmissionBrand || initialData.transmissionType || initialData.transmissionGears));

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
      transmission: {
        transmissionSummary: values.transmissionSummary,
        transmissionBrand: values.transmissionBrand,
        transmissionType: values.transmissionType,
        transmissionGears: values.transmissionGears,
      },
    };

    try {
      const resp=  await specificationService.updateSpecification(fleetId, payload);   
      setFormValues(values);
      resetForm();
     navigate(`/fleets/${fleetId}`, { state: { tabIndex: 1 } });
    } catch (error) {
      console.error("Error submitting transmission data:", error);
    }
  };

  return (
    <>
      <div>
        <h2 className="text-2xl font-semibold pb-6 pt-6">Transmissions</h2>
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
              {/* Transmission Summary */}
              <div>
                <Field>
                  <Label>Transmission Summary</Label>
                  <Input
                    type="text"
                    name="transmissionSummary"
                    value={values.transmissionSummary}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionSummary"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              {/* Transmission Brand */}
              <div>
                <Field>
                  <Label>Transmission Brand</Label>
                  <Input
                    type="text"
                    name="transmissionBrand"
                    value={values.transmissionBrand}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionBrand"
                    component="div"
                    className="text-red-500 text-xs mt-1"
                  />
                </Field>
              </div>

              {/* Transmission Type */}
              <div>
                <Field>
                    <Label>Transmission Type</Label>
                    <Select
                    as="select" 
                    name="transmissionType"
                    value={values.transmissionType}
                    onChange={handleChange}
                    >
                    <option value="">-- Select Transmission Type --</option>
                    {transmissionTypes.map((option) => (
                        <option key={option.value} value={option.value}>
                        {capitalize(option.label)}
                        </option>
                    ))}
                    </Select>
                    <ErrorMessage
                        name="transmissionType"
                        component="div"
                        className="text-red-500 text-xs mt-1"
                    />
                </Field>
              </div>

              {/* Transmission Gears */}
              <div>
                <Field>
                  <Label>Transmission Gears</Label>
                  <Input
                    type="number"
                    name="transmissionGears"
                    value={values.transmissionGears}
                    onChange={handleChange}
                  />
                  <ErrorMessage
                    name="transmissionGears"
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
};

export default TransmissionForm;
