import { Form, redirect } from "react-router-dom";
import { FormInput, NavlinkBtn, SubmitBtn } from "../../components";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";
import GoogleLoginButton from "../../components/GoogleLoginButton";
export const loader = async () => {
  try {
    const resp = await customFetch.get("/users/me");
    if (resp?.data?.user) {
      return redirect("/");
    }
  } catch (error) {
    console.log(error);
    return error;
  }
};
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  try {
    await customFetch.post("/auth/login", data);
    toast.success("login successfully");
    return redirect("/");
  } catch (error) {
    const errorMessage =
      error.response?.data?.msg || "please double check your credential";
    toast.error(errorMessage);
    return error;
  }
};
const Login = () => {
  return (
    <main className="min-h-screen w-screen bg-base-200 p-0">
      <div className="flex min-h-screen w-full items-center justify-center px-4 py-8">
        <Form method="POST" action="" className="w-full max-w-md">
          <fieldset className="fieldset rounded-2xl bg-base-100 p-5 shadow-xl sm:p-8">
            <legend className="mb-5 text-center text-2xl font-bold sm:text-3xl">
              login
            </legend>
            {/* username  */}
            <FormInput
              type="text"
              name="username"
              label="username"
              autoComplete="username"
            />

            {/* password  */}
            <FormInput
              type="password"
              name="password"
              label="password"
              autoComplete="new password"
            />
            <div className="mt-2 flex justify-start">
              <NavlinkBtn to="/signup" text="Don't have an account ?" />
            </div>
            <SubmitBtn text="login" />
            <div className="divider">OR</div>

            <div className="flex justify-center">
              <GoogleLoginButton />
            </div>
          </fieldset>
        </Form>
      </div>
    </main>
  );
};

export default Login;
