// Sidebar.js

const Test = () => {
  return (
    <div className="flex h-screen bg-gray-100 ">
      {/* Sidebar */}
      <div className="w-64 bg-gray-800 text-white p-6 flex flex-col">
        <h2 className="text-2xl font-semibold text-center border-b-2 border-gray-700 pb-4 mb-6">
          My App
        </h2>

        {/* Friends Section */}
        <div className="mb-6 overflow-y-auto  ">
          <h3 className="text-lg font-bold text-gray-300 uppercase mb-4">
            Friends
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                John Doe
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Jane Smith
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Jane Smith
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Jane Smith
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Jane Smith
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Jane Smith
              </a>
            </li>
          </ul>
        </div>

        {/* Friend Requests Section */}
        <div className="mb-6 overflow-auto">
          <h3 className="text-lg font-bold text-gray-300 uppercase mb-4">
            Friend Requests
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Alex Brown
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Emily White
              </a>
            </li>
          </ul>
        </div>

        {/* All Users Section */}
        <div>
          <h3 className="text-lg font-bold text-gray-300 uppercase mb-4 ">
            All Users
          </h3>
          <ul className="space-y-2">
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Michael Johnson
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Sarah Lee
              </a>
            </li>
            <li>
              <a href="#" className="block px-4 py-2 hover:bg-gray-700">
                Sarah Lee
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-8 bg-gray-50">
        <h1 className="text-3xl font-bold text-gray-800">Welcome to My App</h1>
      </div>
    </div>
  );
};

export default Test;
