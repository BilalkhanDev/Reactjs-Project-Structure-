import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Spinner from '../../theme/components/spinner';
import { Select } from "components/select";
import serviceAreaService from './service/serviceArea.service';
import { useNavigate } from 'react-router';
import { useParams } from "react-router-dom";

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  zipCodes: Yup.string().required('Zip Code is required'),
  isActive: Yup.string().required('Status is required'),
});

export default function ServiceAreaForm() {
  const { id } = useParams();
  const navigate = useNavigate();  

  const [formValues, setFormValues] = useState({
    id: '',
    title: '',
    description: '',
    zipCodes: '',
    isActive: '',
  });

  useEffect(() => {
    if (id) {
      serviceAreaService.getServiceAreaById(id).then((res) => {
        setFormValues({
          id: res._id,
          title: res.title || '',
          description: res.description || '',
          zipCodes: Array.isArray(res.zipCodes) ? res.zipCodes.join(", ") : '',
          isActive: res.isActive ? 'active' : 'inactive',
        });
      });
    }
  }, [id]);

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      description: values.description,
      zipCodes: values.zipCodes
        ? values.zipCodes.split(",").map((z) => z.trim())
        : [],
      isActive: values.isActive === "active",
    };

    console.log("Submitting Payload:", payload);

    try {
      if (formValues.id) {
        await serviceAreaService.updateServiceAreaById(formValues.id, payload);
      } else {
        await serviceAreaService.createServiceArea(payload);
      }

      resetForm();
      navigate("/service-area");
    } catch (error) {
      console.error("Error submitting service data:", error.response?.data || error);
    }
  };

  return (
    <Formik
      initialValues={formValues}
      enableReinitialize={true}  
      validationSchema={validationSchema}
      onSubmit={handleSubmit}
    >
      {({ values, handleChange, isSubmitting, setFieldValue }) => (
        <Form>
          <div>
            <h2 className="text-2xl font-semibold py-6">Service Area</h2>
          </div>
          <div className="grid grid-cols-2 gap-4">
            
            {/* Name */}
            <div>   
              <Field>
                <Label>Name</Label>
                <Input
                  type="text"
                  name="title"
                  value={values.title}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="title"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>

            {/* Description */}
            <div>   
              <Field>
                <Label>Description</Label>
                <Input
                  type="text"
                  name="description"
                  value={values.description}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="description"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>
  
            {/* Zip Codes */}
            <div>
              <Field>
                <Label>Zip Code</Label>
                <Input
                  type="text"
                  name="zipCodes"
                  value={values.zipCodes}
                  onChange={handleChange}
                />
                <ErrorMessage
                  name="zipCodes"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>
  
            {/* Status */}
            <div>
              <Field>
                <Label>Status</Label>
                <Select
                  name="isActive"
                  value={values.isActive || ""} 
                  onChange={(e) => setFieldValue("isActive", e.target.value)}
                >
                  <option value="">-- Select Status --</option>
                  <option value="active">Active</option>
                  <option value="inactive">Inactive</option>
                </Select>
                <ErrorMessage
                  name="isActive"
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
  );
}
