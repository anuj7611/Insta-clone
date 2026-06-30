import { createContext } from "react";

export type TPostContext = {
  posts: {
    id: number;
    content: string;
  }| null;
  isLoading: boolean;
  refreshPosts: () => Promise<void>;
};

export const PostContext = createContext<TPostContext>({
  posts: null,
  isLoading: false,
  refreshPosts: async() => {},
});