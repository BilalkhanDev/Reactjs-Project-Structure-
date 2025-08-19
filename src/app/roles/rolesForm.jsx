import React, { useEffect, useState } from 'react';
import { Field, Label } from 'components/fieldset';
import { Input } from 'components/input';
import { Button } from 'components/button';
import { Formik, Form, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import Spinner from '../../theme/components/spinner';
import {Select} from '../../theme/components/select';
import {Textarea} from '../../theme/components/textarea';
import { useNavigate, useParams } from 'react-router';
//import vendorService from './service/vendor.service';


const validationSchema = Yup.object({
    name: Yup.string().required('Name is required'),
    type: Yup.string().required('Type is required'),
    permission: Yup.string().required('Permission is required'),
    description: Yup.string().required('Description is required'),
    isActive: Yup.string().notRequired(),
});

export default function RolesForm() {
    const  {id} = useParams();
    console.log("id",id)
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);

    const [formValues, setFormValues] = useState({
        name: '',
        type: '',
        permission: '',
        description: '',
        isActive: '',
    });

    useEffect(() => {
      if (id) {
        setLoading(true);
        vendorService.getVendorById(id)
          .then((res) => {
            setFormValues({
              name: res.name || "",
              type: res.type || "",
              permission: res.permission || "",
              description: res.description || "",
              isActive: res.isActive ? 'active' : 'inactive',
            });
          })
          .finally(() => setLoading(false));
      }
    }, [id]);

    const handleSubmit = async (values, { resetForm }) => {
      const payload = {
        name: values.name,
        type: values.type,
        permission: values.permission,
        description: values.description,
        isActive: values.isActive === "active",
      };

      console.log("Submitting Payload:", payload);

      try {
        if (id) {
          await vendorService.updateVendorById(id, payload);
        } else {
          await vendorService.createVendor(payload);
        }

        resetForm();
        navigate("/roles");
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
                        
                        {/* name */}
                        <div>
                        <Field>
                            <Label className="font-medium mb-1 block">Name</Label>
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

                        {/* type */}
                        <div>
                        <Field>
                            <Label className="font-medium mb-1 block">Type</Label>
                            <Input
                            type="text"
                            name="type"
                            value={values.type}
                            onChange={handleChange}
                            />
                            <ErrorMessage
                            name="type"
                            component="div"
                            className="text-red-500 text-xs mt-1"
                            />
                        </Field>
                        </div>
                    </div>
                        {/* permission */}
                        <div>
                        <Field>
                            <Label className="font-medium mb-1 block">Permission</Label>
                            <Input
                            type="text"
                            name="permission"
                            value={values.permission}
                            onChange={handleChange}
                            />
                            <ErrorMessage
                            name="permission"
                            component="div"
                            className="text-red-500 text-xs mt-1"
                            />
                        </Field>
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




