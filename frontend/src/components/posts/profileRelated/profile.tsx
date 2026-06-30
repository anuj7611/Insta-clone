import PostContent from "../postRalated/post-content";
import ProfileHeader from "./profile-header";
import axios from "axios";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Heart, MessageCircleMore, Send } from "lucide-react";
import { Spinner } from "@/components/ui/spinner";

const Profile = () => {
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    async function handleLoadPosts() {
      const token = localStorage.getItem("token");
      console.log(token);
      try {
        setLoading(true);
        const response = await axios.get(
          "http://localhost:3000/post/my-posts",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        console.log(response.data);
        setPosts(response.data.posts);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    }

    handleLoadPosts();
  }, []);

  if (loading === true) {
    return (
      <div className="w-full h-screen flex items-center justify-center">
        <h2 className="w-40">
          <Spinner />
        </h2>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full items-center gap-5 mt-10">
      <ProfileHeader />

      <div className="flex w-250 flex-wrap gap-5">
        {posts.map((post: any) => (
          <Card
            key={post.id}
            className="w-80 h-72 object-cover object-center flex border-none shadow-none overflow-hidden relative"
          >
            <div className="w-full h-full overflow-hidden relative group">
              <PostContent postImage={post.postContents[0].url} />

              <div className="absolute inset-0 bg-gray-600  flex items-center justify-center opacity-0 group-hover:opacity-80 transition-opacity duration-300">
                <div className="flex gap-6 text-black text-xl">
                  <button className="p-2 rounded-full bg-black bg-opacity-100 hover:bg-opacity-100">
                    <Heart />
                  </button>

                  <button className="p-2 rounded-full bg-black bg-opacity-100 hover:bg-opacity-10">
                    <MessageCircleMore />
                  </button>

                  <button className="p-2 rounded-full bg-black bg-opacity-100 hover:bg-opacity-100">
                    <Send />
                  </button>
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default Profile;
