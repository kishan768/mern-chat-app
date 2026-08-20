import { Form, redirect } from "react-router-dom";
import {
  FormInput,
  GenderInput,
  NavlinkBtn,
  SubmitBtn,
} from "../../components";
import toast from "react-hot-toast";
import { customFetch } from "../../utils/Utils";
export const loader = async () => {
  try {
    const resp = await customFetch.get("/users/me");
    if (resp?.data?.user) return redirect("/");
  } catch (error) {
    console.log(error);
    return error;
  }
};
export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData);
  // console.log(data);
  try {
    await customFetch.post("/auth/signup", data);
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
    <main className="min-h-screen w-screen bg-base-200 p-0">
      <div className="flex min-h-screen w-full items-center justify-center px-4 py-8">
        <Form method="POST" action="" className="w-full max-w-md">
          <fieldset className="fieldset rounded-2xl bg-base-100 p-5 shadow-xl sm:p-8">
            <legend className="mb-5 text-center text-2xl font-bold sm:text-3xl">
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
      </div>
    </main>
  );
};

export default SignUp;
