import ImageKit from "imagekit-javascript";
import axios from "axios";
import { Input } from "@/components/ui/input";
import { useState } from "react";

const imagekit = new ImageKit({
  publicKey: "public_ZZ0cI0Z4Xge1XlfNocZE3xOXO0c=",
  urlEndpoint: "https://ik.imagekit.io/anujsaini",
});

const ProfileImage = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    if (!file) {
      setSelectedFile(null);
      return;
    }
    setSelectedFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const file = selectedFile;

    if (!file) return;

    const token = localStorage.getItem("token");

    const response = await axios.get("http://localhost:3000/media/auth", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    try {
      const imgResponse = await imagekit.upload({
        file: file,
        expire: response.data.creds.expire,
        signature: response.data.creds.signature,
        token: response.data.creds.token,
        fileName: "xyz.png",
      });

      console.log(imgResponse.thumbnailUrl);

      const backendResp = await axios.put(
        "http://localhost:3000/users/update-profile-img",
        {
          profileImageUrl: imgResponse.thumbnailUrl,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(backendResp);
    } catch (error) {
      console.log(error);
    }

    console.log(response);
  };

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: "12px",
        width: "250px",
      }}
    >
      <form onSubmit={handleSubmit}>
        <Input type="file" accept="image/*" onChange={handleImageChange} />

        {preview && (
          <img
            src={preview}
            alt="Preview"
            style={{
              width: "200px",
              height: "200px",
              objectFit: "cover",
              borderRadius: "8px",
              border: "1px solid #ddd",
            }}
          />
        )}

        <button>Submit</button>
      </form>
    </div>
  );
};

export default ProfileImage;
