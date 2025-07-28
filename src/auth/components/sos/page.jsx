import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import { Heading } from "../../../components/heading";
import authService from "../../authService/auth.service";
import { useLocalStorage } from "../../../hooks/common/useLocalStorage";

export default function SingleSignOn() {
  const navigate = useNavigate();
  const [, setAuthToken] = useLocalStorage('auth-token', null)
  const [, setRefreshToken] = useLocalStorage('refresh-token', null)
  const [, setExternalApiToken] = useLocalStorage('external-api-token', null)
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const EXTERNAL_URL = import.meta.env.VITE_EXTERNAL_API_URL;
  useEffect(() => {
    async function handleSosRedirect() {
      const token = searchParams.get("token")

      if (!token) {
        setError("Missing authentication token in the URL.")
        window.location.href = EXTERNAL_URL
        return
      }

      try {
        const decoded = jwtDecode(token)
        const nowInSeconds = Math.floor(Date.now() / 1000)

        if (decoded.exp < nowInSeconds) {
          throw new Error("Token is expired.")
        }

        const response = await authService.Sos(token)
        console.log("res", response)

        if (response) {
          const { accessToken, refreshToken } = response

          setAuthToken(accessToken)
          setRefreshToken(refreshToken)
          setExternalApiToken(token)

          navigate("/")
        }
      } catch (err) {
        console.error(err)
        setError("Something went wrong while processing your secure login.")
        // window.location.href = EXTERNAL_URL
      }
    }

    handleSosRedirect()
  }, [navigate, searchParams, setAuthToken, setRefreshToken, setExternalApiToken])

  return (
    <div className="flex h-screen items-center justify-center bg-zinc-50 px-4">
      <Heading as="h2">Secure Login </Heading>
      {error ? (
        <p className="text-red-600">{error}</p>
      ) : (
        <>
          <p className="text-zinc-700"> Processing your secure login…</p>
        </>
      )}
    </div>
  );
}
