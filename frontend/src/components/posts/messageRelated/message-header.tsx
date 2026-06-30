import { Input } from "@/components/ui/input";
import posts from "../../data/post-data";
import PostHeader from "../postRalated/post-header";
import { SquarePen } from "lucide-react";
import StroyRibbon from "../storyRelated/story-ribbon";

const MessageHeader = () => {
  return (
    <div className=" w-120 flex flex-col gap-3 border-l-2 px-4">
      <div className="flex items-center justify-between px-3">
        <h1 className="font-medium text-2xl">its-anuj-saini</h1>
        <SquarePen />
      </div>
      <Input className="px-6 py-4 rounded-full w-110" placeholder="search" />
      <StroyRibbon />
      <div className="flex justify-between px-4">
        <h2 className="font-medium">Messagses</h2>
        <h2 className="font-medium">Requests</h2>
      </div>
      <div>
        {posts.map((post) => (
          <div
            key={post.id}
            className="w-110 h-auto rounded-2xl flex flex-col gap-5 hover:bg-gray-700"
          >
            <PostHeader
              username={post.username}
              profileImage={post.profileImage}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default MessageHeader;
