import { Ellipsis } from "lucide-react";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import { Button } from "@/components/ui/button";

type Props = {
  username: string;
  profileImage: string;
};

const PostHeader = ({ username, profileImage }: Props) => {
  return (
    <div className="flex items-center justify-between p-2">
      <div className="flex items-center gap-4">
        {/* Gradient Border */}
        <div className="rounded-full bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600 p-0.5">
          <div className="rounded-full bg-background p-0.5">
            <Avatar className="h-12 w-12">
              <AvatarImage src={profileImage} alt={username} />
              <AvatarFallback>
                {username.slice(0, 2).toUpperCase()}
              </AvatarFallback>
            </Avatar>
          </div>
        </div>

        <h1 className="text-sm font-semibold">{username}</h1>
      </div>

      <Button variant="ghost" size="icon">
        <Ellipsis className="h-5 w-5" />
      </Button>
    </div>
  );
};

export default PostHeader;
