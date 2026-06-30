import { Avatar, AvatarImage, AvatarFallback } from "@/components/ui/avatar";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";
import { Card } from "@/components/ui/card";
import ProfileImage from "./profile-image";
import axios from "axios";
import { useEffect, useState } from "react";

const ProfileHeader = () => {
  const [post, setPost] = useState(0);
  const [follower, setFollower] = useState(0);
  const [following, setFollowing] = useState(0);
  const [username, setUsername] = useState("");
  const [fullname, setFullname] = useState("");
  const [image, setImage] = useState("");

  useEffect(() => {
    const getSelfInfo = async () => {
      const token = await localStorage.getItem("token");
      const response = await axios.get(
        "http://localhost:3000/users/self-info",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(response.data);
      setPost(response.data.postInfo);
      setFollower(response.data.followerInfo);
      setFollowing(response.data.followingInfo);
      setFullname(response.data.userInfo.fullname);
      setUsername(response.data.userInfo.username);
      setImage(response.data.userInfo.profileUrl);
    };

    getSelfInfo();
  }, []);

  return (
    <Card className="border-none shadow-none">
      <div className="flex gap-10 items-center">
        <div className="rounded-full p-0.5 bg-linear-to-tr from-yellow-400 via-pink-500 to-purple-600">
          <div className="rounded-full bg-white p-1">
            <Avatar className="w-35 h-35">
              <AvatarImage src={image} alt="Profile" className="object-cover" />

              <AvatarFallback>AS</AvatarFallback>
            </Avatar>
          </div>
        </div>

        <div className="flex flex-col gap-1">
          <h1 className="text-2xl font-medium">{username}</h1>

          <h4 className="font-medium">{fullname}</h4>

          <div className="flex gap-5">
            <p className="font-medium">{post} Posts</p>

            <p className="font-medium">{follower} followers</p>

            <p className="font-medium">{following} following</p>
          </div>
        </div>
      </div>
      <div className="flex mt-3 mb-5 gap-5">
        <Dialog>
          <DialogTrigger>
            <h2 className="px-13 w-70 py-3 rounded text-md font-medium bg-gray-600 text-white hover:bg-gray-700">
              Edit Profile
            </h2>
          </DialogTrigger>
          <DialogContent className="w-full">
            <ProfileImage />
          </DialogContent>
        </Dialog>

        <Dialog>
          <DialogTrigger>
            <h2 className="px-13 w-70 py-3 rounded text-md font-medium bg-gray-600 text-white hover:bg-gray-700">
              View Archieve
            </h2>
          </DialogTrigger>
          <DialogContent className="w-full">No Archieves</DialogContent>
        </Dialog>
      </div>
    </Card>
  );
};

export default ProfileHeader;
