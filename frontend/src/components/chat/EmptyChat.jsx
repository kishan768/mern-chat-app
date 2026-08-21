import { BsChatDots } from "react-icons/bs";

const EmptyChat = () => {
  return (
    <div className="flex h-screen flex-col items-center justify-center text-center px-6">
      <div className="mb-6 rounded-full bg-primary/10 p-6">
        <BsChatDots className="text-6xl text-primary" />
      </div>
      <h2 className="text-3xl font-bold">Welcome to ChatApp</h2>
      <p className="mt-3 max-w-md text-base-content/70">
        Select a friend from the friends to start chatting.
      </p>
    </div>
  );
};
export default EmptyChat;
