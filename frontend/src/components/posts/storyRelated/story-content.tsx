type Props = {
  username: string;
  profileImage: string;
};

const StoryContent = ({ username, profileImage }: Props) => {
  return (
    <div className="flex flex-col gap-2 items-center">
      <div className="rounded-full p-0.5 bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600">
        <div className="rounded-full bg-white p-0.5">
          <img src={profileImage} alt="" className="w-15 h-15 rounded-full" />
        </div>
      </div>
      <h1 className="text-xs">{username}</h1>
    </div>
  );
};

export default StoryContent;
