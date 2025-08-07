import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { Checkbox, CheckboxField } from 'components/checkbox';
import Spinner from '../../theme/components/spinner';
import { Select } from "components/select";
import { useNavigate, useParams } from 'react-router';
import equipmentService from './service/equipments.service';
import { Textarea } from 'components/textarea';



const validationSchema = Yup.object({
    title: Yup.string().required('Name is required'),
    description: Yup.string().required('Description is required'),
    code: Yup.string().required('Code is required'),
    isActive: Yup.string().required('Status At is required'),
});

export default function EquipmentsForm() {

    const { id } = useParams();
    const navigate = useNavigate(); 

    const [formValues, setFormValues] = useState({
        title: '',
        description: '',
        code: '',
        isActive: ''
    });

    useEffect(() => {
        if (id) {
            equipmentService.getEquipmentById(id).then((res) => {
            setFormValues({
            id: res._id,
            title: res.title || '',
            description: res.description || '',
            code: res.code || '',
            isActive: res.isActive ? 'active' : 'inactive',
            });
        });
        }
    }, [id]);

    const handleSubmit = async (values, { resetForm }) => {
        const payload = {
        title: values.title,
        description: values.description,
        code: values.code,
        isActive: values.isActive === "active",
        };

        console.log("Submitting Payload:", payload);

        try {
        if (formValues.id) {
            await equipmentService.updateEquipmentById(formValues.id, payload);
        } else {
            await equipmentService.createEquipment(payload);
        }

        resetForm();
        navigate("/equipments");
        } catch (error) {
        console.error("Error submitting service data:", error.response?.data || error);
        }
    };
      
    
  return (
      <>
        <Formik
              initialValues={formValues}
              enableReinitialize={true}  
              validationSchema={validationSchema}
              onSubmit={handleSubmit}
            >
              {({ values, handleChange, isSubmitting, setFieldValue }) => (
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

                    {/* Code */}
                    <div>
                      <Field>
                        <Label className="font-medium mb-1 block">Code</Label>
                        <Input
                          type="text"
                          name="code"
                          value={values.code}
                          onChange={handleChange}
                        />
                        <ErrorMessage
                          name="code"
                          component="div"
                          className="text-red-500 text-xs mt-1"
                        />
                      </Field>
                    </div>
                  </div>
                    {/* Status */}
                    <div>
                      <Field>
                        <Label className="font-medium mt-2 block">Status</Label>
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
                  {/* Description */}
                  <div className="mt-2">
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
              )}
            </Formik>
      </>
    );
};




