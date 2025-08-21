// /src/components/Login.js
import { useNavigate } from 'react-router-dom';
import { Button } from 'components/button';
import { Field, Label } from 'components/fieldset';
import { Heading } from 'components/heading';
import { Input } from 'components/input';
import { Strong, Text, TextLink } from 'components/text';
import { Formik, Form, Field as FormikField, ErrorMessage } from 'formik';
import * as Yup from 'yup';
import { useLocalStorage } from '../../hooks/useLocalStorage';
import { useDispatch, useSelector } from 'react-redux';
import { loginEffect } from '../../store/effects/user.effects';
import { customToast } from '../../theme/components/custom-toast';




const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

const Login = () => {
  const navigate = useNavigate(); 
  const dispatch=useDispatch()

  const { loading, error } = useSelector((state) => state.user); // Get loading and error from state

  const handleSubmit = async (values) => {
    try {
      const { email, password } = values;
      await dispatch(loginEffect({ email, password })).unwrap();
      customToast.success("Login successful");
      navigate('/');

    } catch (err) {
      customToast.error(err?.response?.data?.message || "Internal Server Error");
      // toast.error(err?.response?.data?.message || "Internal Server Error")
    }
  };

  return (
    <Formik
      initialValues={{ email: '', password: '' }}
      validationSchema={LoginSchema}
      onSubmit={handleSubmit}
    >
      {({ handleChange, handleBlur, values }) => (
        <Form className="grid w-full max-w-sm grid-cols-1 gap-8">
          <Heading>Sign in to your account</Heading>

          <Field>
            <Label>Email</Label>
            <Input
              type="email"
              name="email"
              value={values.email}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <ErrorMessage name="email" component="div" className="text-sm text-red-500 mt-1" />
          </Field>

          <Field>
            <Label>Password</Label>
            <Input
              type="password"
              name="password"
              value={values.password}
              onChange={handleChange}
              onBlur={handleBlur}
            />
            <ErrorMessage name="password" component="div" className="text-sm text-red-500 mt-1" />
          </Field>

          <div className="flex items-center justify-between">
            <Text>
              <TextLink>
                <Strong>Forgot password?</Strong>
              </TextLink>
            </Text>
          </div>

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>

        </Form>
      )}
    </Formik>
  );
};

export default Login;
