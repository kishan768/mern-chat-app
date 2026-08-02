import { useNavigation } from "react-router-dom";

const SubmitBtn = ({ text }) => {
  const navigation = useNavigation();
  return (
    <button
      className="btn btn-primary capitalize mt-4"
      disabled={navigation.state === "submitting"}
      type="submit"
    >
      {navigation.state === "submitting" ? (
        <span className="loading loading-spinner"></span>
      ) : (
        text || "submit"
      )}
    </button>
  );
};
export default SubmitBtn;
