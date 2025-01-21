import { FaSearch } from "react-icons/fa";

const SearchInput = () => {
  return (
    <form className="flex items-center gap-2">
      <input
        type="text"
        placeholder="Search..."
        className="input input-bordered rounded-full"
        name=""
        id=""
      />
      <button className="btn btn-circle bg-sky-500 text-white" type="button">
        <FaSearch />
      </button>
    </form>
  );
};

export default SearchInput;
