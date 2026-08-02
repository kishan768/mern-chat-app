const Avatar = ({ src, alt, size = "md", online = false }) => {
  const sizes = {
    sm: "w-10",
    md: "w-12",
    lg: "w-16",
    xl: "w-24",
  };
  return (
    <div className={`avatar ${online ? "avatar-online" : ""}`}>
      <div className={`${sizes[size]} rounded-full`}>
        {src ? (
          <img src={src} alt={alt} />
        ) : (
          <span className="flex p-0.5 h-full w-full items-center justify-center text-lg font-semibold">
            {alt?.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
    </div>
  );
};
export default Avatar;
