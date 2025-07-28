import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/button'
import { Checkbox, CheckboxField } from '../../components/checkbox'
import { Field, Label } from '../../components/fieldset'
import { Heading } from '../../components/heading'
import { Input } from '../../components/input'
import { Strong, Text, TextLink } from '../../components/text'
import { Formik, Form, Field as FormikField, ErrorMessage } from 'formik'
import * as Yup from 'yup'
import authService from '../../services/authService'

// import { useLocalStorage } from '../../../hooks/common/useLocalStorage'

const LoginSchema = Yup.object().shape({
  email: Yup.string().email('Invalid email').required('Email is required'),
  password: Yup.string().min(6, 'Minimum 6 characters').required('Password is required'),
})

const Login = () => {
  const navigate = useNavigate()
  // const [, setAuthToken] = useLocalStorage('auth-token', null)
  // const [, setRefreshToken] = useLocalStorage('refresh-token', null)

  const handleSubmit = async (values) => {
    const response = await authService.login(values)
    if (response) {
      localStorage.setItem("auth-token",response?.accessToken)
      localStorage.setItem("refresh-token",response?.refreshToken)
      navigate('/')
    }

    
  }

  return (
    <Formik
      initialValues={{ email: '', password: ''}}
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
            {/* <CheckboxField>
              <FormikField as={Checkbox} name="remember" />
              <Label>Remember me</Label>
            </CheckboxField> */}
            <Text>
              <TextLink>
                <Strong>Forgot password?</Strong>
              </TextLink>
            </Text>
          </div>

          <Button type="submit" className="w-full">
            Login
          </Button>
        </Form>
      )}
    </Formik>
  )
}

export default Login