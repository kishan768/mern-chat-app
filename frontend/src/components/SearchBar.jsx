import { FiSearch } from "react-icons/fi";

const SearchBar = () => {
  return (
    <label className="input input-bordered flex items-center  gap-2 w-full">
      <FiSearch className="text-lg opacity-70" />
      <input
        type="text"
        className="grow "
        placeholder="search friends..."
        name=""
        id=""
      />
    </label>
  );
};
export default SearchBar;
