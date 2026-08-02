import { Link } from "react-router-dom";

const NavlinkBtn = ({ to, text }) => {
  return (
    <Link
      to={to}
      className="text-sm hover:underline  hover:text-blue-600 mt-2 inline-block"
    >
      {text}
    </Link>
  );
};
export default NavlinkBtn;
