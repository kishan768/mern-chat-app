import { Form, redirect } from "react-router-dom";
import {
  FormInput,
  GenderInput,
  NavlinkBtn,
  SubmitBtn,
} from "../../components";
import toast from "react-hot-toast";
import { customFetch } from "../../utils/Utils";
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  // console.log(data);
  try {
    const response = await customFetch.post("/auth/signup", data);
    toast.success("Signup successfully");
    return redirect("/login");
  } catch (error) {
    const errorMessage =
      error.response?.data?.msg || "please double check your credential";
    toast.error(errorMessage);
    return null;
  }
};

const SignUp = () => {
  return (
    <Form method="POST" action="">
      <fieldset className="fieldset bg-base-200 border-base-300 rounded-box  border p-6 min-w-96">
        <legend className="fieldset-legend text-lg text-center font-bold capitalize">
          signup
        </legend>
        {/* Full Name  */}
        <FormInput
          type="text"
          name="fullName"
          label="fullName"
          autoComplete="fullName"
        />
        {/* user Name  */}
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
        {/* confirm password  */}
        <FormInput
          type="password"
          name="confirmPassword"
          label="confirmPassword"
          autoComplete="confirm password"
        />
        {/* Gender checkbox here */}
        <GenderInput name="gender" label="Gender" />

        <NavlinkBtn to="/login" text="Already have an account?" />
        <SubmitBtn text="signup" />
      </fieldset>
    </Form>
  );
};

export default SignUp;
