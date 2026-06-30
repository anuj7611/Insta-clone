import StoryContent from "./story-content";
import posts from "@/components/data/post-data";

import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Card } from "@/components/ui/card";

const StroyRibbon = () => {
  return (
    <ScrollArea className="w-full mt-5 whitespace-nowrap">
      <div className="flex gap-3 items-center justify-center px-2">
        {posts.map((post) => (
          <Card
            key={post.id}
            className="border-none shadow-none bg-transparent"
          >
            <StoryContent
              username={post.username}
              profileImage={post.profileImage}
            />
          </Card>
        ))}
      </div>

      <ScrollBar orientation="horizontal" />
    </ScrollArea>
  );
};

export default StroyRibbon;
