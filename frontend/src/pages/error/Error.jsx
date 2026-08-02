import { useRouteError } from "react-router-dom";

const Error = () => {
  const error = useRouteError();
  console.log(error);
  // if(error.status===404){
  //     return
  // }
  return <div>Error</div>;
};
export default Error;
