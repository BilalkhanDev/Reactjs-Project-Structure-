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


const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
});

const Login = () => {
  const navigate = useNavigate();
  const [, setAuthToken] = useLocalStorage('auth-token', null);
  const [, setRefreshToken] = useLocalStorage('refresh-token', null);  
  const dispatch=useDispatch()

  const { loading, error } = useSelector((state) => state.user); // Get loading and error from state

  const handleSubmit = async (values) => {
    try {
      const { email, password } = values;
     const resp= await dispatch(loginEffect({ email, password })).unwrap()
     console.log("resp",resp)
      navigate('/')
    } catch (err) {
      console.error('Login failed:', err);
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

          {/* Display the loading state while the login is being processed */}
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Logging in...' : 'Login'}
          </Button>
          
          {/* Display the error message if the login fails */}
          {error && <div className="text-sm text-red-500 mt-2">{error.message}</div>}
        </Form>
      )}
    </Formik>
  );
};

export default Login;
