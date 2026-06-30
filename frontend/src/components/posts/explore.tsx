import PostContent from "./postRalated/post-content";
import posts from "../data/post-data";
import { Card } from "@/components/ui/card";
import { useEffect, useState } from "react";
import { useFormState } from "react-hook-form";
import axios from "axios";
import { set } from "zod";
import { Button } from "../ui/button";

const Explore = () => {
  const [username, setUsername] = useState("");
  const [users, setUsers] = useState([]);
  const [isUserTyping, setIsUserTyping] = useState(false);
  const [typingEndTimer, setTypingEndTimer] = useState<number | null>(null);
  const [me, setMe] = useState(null);
  const [userFollow, setUserFollow] = useState("follow");

  useEffect(() => {
    console.log(users);

    const user =
      localStorage.getItem("user") !== null
        ? JSON.parse(localStorage.getItem("user"))
        : null;
    setMe(user);
  }, []);

  const fetchUsers = async () => {
    try {
      const token = await localStorage.getItem("token");
      const response = await axios.get(
        `http://localhost:3000/users?username=${username}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      console.log(response.data);

      setUsers(response.data.users);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    if (
      isUserTyping === false &&
      typingEndTimer !== null &&
      username.length > 2
    ) {
      fetchUsers();
    }
  }, [isUserTyping, typingEndTimer, username]);

  const handleUsernameChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    if (typingEndTimer) {
      clearTimeout(typingEndTimer);
    }

    setIsUserTyping(true);
    setUsername(e.target.value);

    setTypingEndTimer(setTimeout(() => setIsUserTyping(false), 1000));
  };

  const handleFollowing = async (id: number) => {
    console.log(id);
    const token = await localStorage.getItem("token");

    const response = await axios.post(
      `http://localhost:3000/follow/follow/${id}`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },

      setUserFollow("following"),
    );
    console.log(response.data);
  };

  return (
    <div>
      <div className="relative w-180 mx-auto flex justify-center items-center ">
        <input
          value={username}
          onChange={handleUsernameChange}
          className="w-180 rounded-2xl px-4 py-1 flex justify-center items-center border"
          type="text"
          placeholder="Search"
        />
        <ul className="absolute flex flex-col gap-2 bg-white rounded-lg w-full -bottom-28  z-100">
          {users.length > 0 &&
            isUserTyping === false &&
            users.map((user) => (
              <li
                className="flex gap-2 p-2  rounded-2xl items-center border w-full"
                key={user.username}
              >
                <div className="bg-black size-7 rounded-full">
                  <img
                    className="rounded-full size-7"
                    src={user.profileUrl}
                    alt=""
                  />
                </div>
                <div className="flex flex-col">
                  <div className="text-xs">{user.username}</div>
                  <div className="text-xs">{user.fullname}</div>
                </div>
                <div className="mx-auto">
                  <Button disabled={user.isAlreadyFollowing}
                    onClick={() => {
                      handleFollowing(user.id);
                    }}
                  >
                    {userFollow}
                  </Button>
                </div>
              </li>
            ))}
        </ul>
      </div>
      <div className="w-full flex items-center justify-center mt-10">
        <div className="flex w-250 flex-wrap gap-5">
          {posts.map((post) => (
            <Card
              key={post.id}
              className="w-80 h-auto rounded-2xl flex bg-gray-300 border-none shadow-none overflow-hidden"
            >
              <PostContent postImage={post.postImage} />
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Explore;
