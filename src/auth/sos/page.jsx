import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { jwtDecode } from "jwt-decode";

import { Heading } from "../../components/heading";
import authService from "../../services/authService";
import Spinner from "../../components/spinner";

export default function SingleSignOn() {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [searchParams] = useSearchParams();
  const EXTERNAL_URL = import.meta.env.VITE_EXTERNAL_API_URL;
  useEffect(() => {
    async function handleSosRedirect() {
      const token = searchParams.get("token");

      if (!token) {
        setError("Missing authentication token in the URL.");
        window.location.href = EXTERNAL_URL;
      }

      try {
        const decoded = jwtDecode(token);

        // if (!decoded?.exp || typeof decoded.exp !== "number") {
        //   throw new Error("Token is missing exp or invalid format.");
        // }

        const nowInSeconds = Math.floor(Date.now() / 1000);
        if (decoded.exp < nowInSeconds) {
          throw new Error("Token is expired.");
        }
        const response = await authService.Sos(token);
        if(response){
                  navigate("/");

        }
      } catch (err) {
        console.error(err);
        //  window.location.href =EXTERNAL_URL
        setError("Something went wrong while processing your secure login.");
      }
    }

    handleSosRedirect();
  }, [navigate, searchParams]);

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
