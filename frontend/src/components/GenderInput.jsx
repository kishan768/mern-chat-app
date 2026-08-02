const GenderInput = ({ label, name }) => {
  return (
    <div className="mt-4">
      <label className="label">{label}</label>

      <div className="flex gap-6 mt-2">
        <label className="label cursor-pointer gap-2">
          <input
            type="radio"
            name={name}
            value="male"
            className="radio radio-primary"
            required
          />
          <span>Male</span>
        </label>

        <label className="label cursor-pointer gap-2">
          <input
            type="radio"
            name={name}
            value="female"
            className="radio radio-primary"
            required
          />
          <span>Female</span>
        </label>
      </div>
    </div>
  );
};

export default GenderInput;
