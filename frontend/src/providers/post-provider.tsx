import { BACKEND_API_URL } from "@/lib/utils";
import axios from "axios";
import { useEffect, useState } from "react";
import type { TPostContext } from "@/context/post-context";
import { PostContext } from "@/context/post-context";

// PostProvider

export function PostProvider({ children }: { children: React.ReactNode }) {
  const [posts, setPosts] = useState<TPostContext["posts"]>(null);
  const [isLoading, setIsLoading] = useState(false);
  const refreshPosts = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get(`${BACKEND_API_URL}/posts`);
      console.log(response.data);
      setPosts(response.data.posts);
    } catch (error) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    refreshPosts();
  }, []);

  return (
    <PostContext.Provider value={{ posts, isLoading, refreshPosts }}>
      {children}
    </PostContext.Provider>
  );
}
