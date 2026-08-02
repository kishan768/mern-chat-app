const FormInput = ({ type, label, name, autoComplete }) => {
  return (
    <>
      <label className="label ">{label}</label>
      <input
        type={type}
        className="input w-full "
        required
        name={name}
        autoComplete={autoComplete}
      />
    </>
  );
};
export default FormInput;
