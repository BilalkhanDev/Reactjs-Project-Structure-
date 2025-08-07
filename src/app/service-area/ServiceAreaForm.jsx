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
import { Textarea } from 'components/textarea';

const validationSchema = Yup.object({
  title: Yup.string().required('Title is required'),
  description: Yup.string().required('Description is required'),
  zipCodes: Yup.array().min(1, "At least one Zip Code is required"),
  isActive: Yup.string().required("Status is required"),
});

export default function ServiceAreaForm() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formValues, setFormValues] = useState({
    id: '',
    title: '',
    description: '',
    zipCodes: [],
    isActive: '',
  });

  useEffect(() => {
    if (id) {
      serviceAreaService.getServiceAreaById(id).then((res) => {
        setFormValues({
          id: res._id,
          title: res.title || '',
          description: res.description || '',
          zipCodes: Array.isArray(res.zipCodes) ? res.zipCodes.flat() : [],
          isActive: res.isActive ? 'active' : 'inactive',
        });
      });
    }
  }, [id]);

  const handleSubmit = async (values, { resetForm }) => {
    const payload = {
      title: values.title,
      description: values.description,
      zipCodes: values.zipCodes, 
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
      {({ values, handleChange, isSubmitting, setFieldValue }) => {
        const [zip, setZip] = useState("");

        const handleAddZip = () => {
          if (zip && !values.zipCodes.includes(zip)) {
            const updated = [...values.zipCodes, zip];
            setFieldValue("zipCodes", updated); 
            setZip("");
          }
        };

        const handleRemoveZip = (code) => {
          const updated = values.zipCodes.filter((z) => z !== code);
          setFieldValue("zipCodes", updated); 
        };

        return (
          <Form className="max-w-4xl p-6 bg-white shadow-md rounded-xl overflow-hidden border border-gray-100">
          
            <h2 className="text-2xl font-semibold">
              {id ? "Edit" : "Add"}
            </h2>

            <div className="grid grid-cols-2 gap-6 mt-6">
            
            {/* Title */}
              <div>
                <Field>
                  <Label className="font-medium mb-1 block">Title</Label>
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

            {/* Status */}
              <div>
                <Field>
                  <Label className="font-medium mb-1 block">Status</Label>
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

            {/* Description */}
            <div className="mt-6">
              <Field>
                <Label className="font-medium mb-1 block">Description</Label>
                <Textarea
                  name="description"
                  rows={3}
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

          {/* Zip Code */}
            <div className="mt-6 border border-dashed border-gray-300 rounded-lg p-4">
              <Field>
              <Label className="font-medium mb-1 block">Zip Code</Label>
                <div className="flex gap-3">
                  <Input
                    type="text"
                    value={zip}
                    onChange={(e) => setZip(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={handleAddZip}
                  >
                    Add
                  </Button>
                </div>

                <div className="flex flex-wrap gap-2 mt-3">
                  {values.zipCodes.map((code) => (
                    <span
                      key={code}
                      className="flex items-center gap-1 px-3 py-1 bg-gray-100 text-xs font-semibold text-gray-700 rounded-md"
                    >
                      {code}
                      <button
                        type="button"
                        onClick={() => handleRemoveZip(code)}
                        className="text-gray-500 hover:text-red-500"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>

                <ErrorMessage
                  name="zipCodes"
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </Field>
            </div>

            {/* Submit */}
            <div className="flex justify-end mt-6">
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
        );
      }}
    </Formik>
  );
}
