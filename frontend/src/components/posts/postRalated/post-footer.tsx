import { Bookmark, Heart, MessageCircleMore, Send } from "lucide-react";

import { Button } from "@/components/ui/button";

type Props = {
  username: string;
  caption: string;
};

const PostFooter = ({ username, caption }: Props) => {
  return (
    <div className="flex flex-col gap-3">
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-2">
          <Button variant="ghost">
            <Heart className="h-8 w-8" />
          </Button>

          <Button variant="ghost">
            <MessageCircleMore className="h-8 w-8" />
          </Button>

          <Button variant="ghost" >
            <Send className="h-8 w-8" />
          </Button>
        </div>

        <Button variant="ghost">
          <Bookmark className="h-8 w-8" />
        </Button>
      </div>
      <div className="flex gap-2 px-2 text-sm">
        <h1 className="font-semibold">{username}</h1>

        <p className="text-muted-foreground">{caption}</p>
      </div>
    </div>
  );
};

export default PostFooter;
