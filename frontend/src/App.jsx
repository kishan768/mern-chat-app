import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "./App.css";
import Home, { loader as homeLoader } from "./pages/home/Home";

import Login, {
  loader as loginLoader,
  action as loginAction,
} from "./pages/login/Login";
import SignUp, {
  loader as signupLoader,
  action as signupAction,
} from "./pages/signup/SignUp";
import { Toaster } from "react-hot-toast";
// import { useAuthContext } from "./context/AuthContext";
// import Test from "./components/Test";
import Error from "./pages/error/Error";
import NotFound from "./pages/error/NotFound";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Home />,
    loader: homeLoader,
  },
  {
    path: "/login",
    element: <Login />,
    action: loginAction,
    loader: loginLoader,
    errorElement: <Error />,
  },
  {
    path: "/signup",
    element: <SignUp />,
    action: signupAction,
    loader: signupLoader,
    errorElement: <Error />,
  },
  {
    path: "*",
    element: <NotFound />,
  },
]);
function App() {
  return (
    <div className=" h-screen flex items-center justify-center">
      <RouterProvider router={router} />
      <Toaster />
    </div>
  );
}

export default App;
