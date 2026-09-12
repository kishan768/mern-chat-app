import { useEffect, useRef } from "react";
import { customFetch } from "../utils/Utils";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";

const GoogleLoginButton = () => {
  const googleButtonRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!window.google || !googleButtonRef.current) {
      return;
    }

    window.google.accounts.id.initialize({
      client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,

      callback: async (response) => {
        try {
          await customFetch.post("/auth/google", {
            credential: response.credential,
          });

          toast.success("Login successfully");

          navigate("/");
        } catch (error) {
          console.error(error);

          const errorMessage =
            error.response?.data?.msg || "Google login failed";

          toast.error(errorMessage);
        }
      },
    });

    window.google.accounts.id.renderButton(googleButtonRef.current, {
      theme: "outline",
      size: "large",
      width: 350,
      text: "signin_with",
    });
  }, [navigate]);

  return <div ref={googleButtonRef}></div>;
};

export default GoogleLoginButton;
