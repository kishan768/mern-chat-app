import Conversastions from "./Conversastions";
import FriendList from "./FriendList";
import LogoutButton from "./LogoutButton";
import SearchInput from "./SearchInput";

const Sidebar = () => {
  return (
    <div className=" border-r border-slate-500 p-4 flex flex-col ">
      <SearchInput />
      <div className="divider px-3"></div>
      <FriendList />
      <div className="my-[1px]"></div>
      {/* all user */}
      <Conversastions />
      <LogoutButton />
    </div>
  );
};

export default Sidebar;
