import { Button } from '../button'
import { useNavigate } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'

const  PageNotFound=()=> {
  const navigate = useNavigate()

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-zinc-50 px-6 text-center">
      {/* SVG Illustration */}
      <svg
        className="h-24 w-24 text-rose-500 mb-6"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
        />
      </svg>

      {/* Heading and Text */}
      <h1 className="text-4xl font-bold text-zinc-800 mb-2">404 — Not Found</h1>
      <p className="text-zinc-600 mb-6 max-w-md">
        The page you're looking for doesn’t exist or has been moved. Please check the URL or go back to the previous page.
      </p>

      {/* Button */}
      <Button onClick={() => navigate(-1)} size="lg" variant="secondary">
        <ArrowLeftIcon className="w-5 h-5 mr-2" />
        Go Back
      </Button>
    </div>
  )
}
export default PageNotFound