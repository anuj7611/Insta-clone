import PostHeader from "./post-header";
import PostContent from "./post-content";
import posts from "../../data/post-data";
import StroyRibbon from "../storyRelated/story-ribbon";
import PostFooter from "./post-footer";

import {
  Card,
  CardContent,
} from "@/components/ui/card";

const Post = () => {
  return (
    <div>
      <StroyRibbon />

      <div className="w-full flex flex-col items-center gap-5 mt-10">
        {posts.map((post) => (
          <Card
            key={post.id}
            className="w-110 rounded-2xl border bg-background shadow-sm"
          >
            <CardContent className="p-5 flex flex-col gap-5">
              <PostHeader
                username={post.username}
                profileImage={post.profileImage}
              />

              <div className="flex flex-col gap-3">
                <PostContent postImage={post.postImage} />

                <PostFooter
                  username={post.username}
                  caption={post.caption}
                />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Post;