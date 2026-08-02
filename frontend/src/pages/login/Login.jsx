import { Form, redirect } from "react-router-dom";
import { FormInput, NavlinkBtn, SubmitBtn } from "../../components";
import { customFetch } from "../../utils/Utils";
import toast from "react-hot-toast";
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  try {
    const response = await customFetch.post("/auth/login", data);
    toast.success("login successfully");
    localStorage.setItem("user", JSON.stringify(response.data));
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
    <Form method="POST" action="">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-6 min-w-96">
        <legend className="fieldset-legend text-lg text-center font-bold capitalize">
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
        <NavlinkBtn to="/signup" text="Don't have an account ?" />

        <SubmitBtn text="login" />
      </fieldset>
    </Form>
  );
};

export default Login;
