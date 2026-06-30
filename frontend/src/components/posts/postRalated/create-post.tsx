import ImageKit from "imagekit-javascript";
import { useState } from "react";
import axios from "axios";

const imagekit = new ImageKit({
  publicKey: "public_ZZ0cI0Z4Xge1XlfNocZE3xOXO0c=",
  urlEndpoint: "https://ik.imagekit.io/anujsaini",
});

const CreatePost = () => {
  return <ImageUploader />;
  // const authenticator = async () => {
  //   try {
  //     const response = await fetch("http://localhost:3000/auth");
  //     if (!response.ok) {
  //       throw new Error("Authentication failed");
  //     }
  //     return await response.json();
  //   } catch (error) {
  //     throw new Error("Authentication request failed");
  //   }
  // };
  // const onSuccess = (res: any) => {
  //   console.log("Upload Success:", res);
  // };
  // const onError = (err: any) => {
  //   console.log("Upload Error:", err);
  // };
  // return (
  //   <div className="min-h-screen bg-black flex items-center justify-center text-white p-4">
  //     <IKContext
  //       publicKey={publicKey}
  //       urlEndpoint={urlEndpoint}
  //       authenticator={authenticator}
  //     >
  //       <div className="w-full max-w-5xl h-[92vh] bg-[#262626] rounded-2xl overflow-hidden border border-[#3a3a3a] shadow-2xl flex flex-col">
  //         <div className="h-14 border-b border-[#3a3a3a] flex items-center justify-between px-5">
  //           <h1 className="text-base font-semibold">Create new post</h1>
  //           <button className="text-sm font-semibold text-[#0095f6] hover:text-[#7cc9ff] transition">
  //             Create Post
  //           </button>
  //         </div>
  //         <div className="flex flex-1 overflow-hidden">
  //           <div className="flex-1 bg-black flex flex-col items-center justify-center border-r border-[#3a3a3a] relative">
  //             <svg
  //               aria-label="Icon to represent media such as images or videos"
  //               className="w-24 h-24 mb-6"
  //               fill="currentColor"
  //               viewBox="0 0 97.6 77.3"
  //             >
  //               <path d="M16.3 0C7.3 0 0 7.3 0 16.3V61c0 9 7.3 16.3 16.3 16.3h65c9 0 16.3-7.3 16.3-16.3V16.3C97.6 7.3 90.3 0 81.3 0h-65zm-3 16.3c0-1.7 1.3-3 3-3h65c1.7 0 3 1.3 3 3V61c0 1.7-1.3 3-3 3h-65c-1.7 0-3-1.3-3-3V16.3zm58.6 10.9c-4.3 0-7.8 3.5-7.8 7.8s3.5 7.8 7.8 7.8 7.8-3.5 7.8-7.8-3.5-7.8-7.8-7.8zM28.7 34.7 16.3 52.2h64.9L61.7 26.8 43 52.2 28.7 34.7z" />
  //             </svg>
  //             <p className="text-[22px] font-light mb-6">
  //               Drag photos and videos here
  //             </p>
  //             <label
  //               htmlFor="file-input"
  //               className="bg-[#0095f6] hover:bg-[#1877f2] transition px-4 py-2 rounded-lg text-sm font-semibold"
  //             >
  //               <input type="file" id="file-input" className="hidden" />
  //               <span className="text-white">Select from computer</span>
  //             </label>
  //           </div>
  //           <div className="w-85 bg-[#262626] flex flex-col">
  //             <div className="p-4 flex items-center gap-3 border-b border-[#3a3a3a]">
  //               <img
  //                 src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=300&auto=format&fit=crop"
  //                 alt="profile"
  //                 className="w-9 h-9 rounded-full object-cover"
  //               />
  //               <div>
  //                 <h3 className="text-sm font-semibold">your_username</h3>
  //                 <p className="text-xs text-gray-400">Instagram User</p>
  //               </div>
  //             </div>
  //             <div className="p-4 border-b border-[#3a3a3a]">
  //               <textarea
  //                 placeholder="Write a caption..."
  //                 className="w-full h-100 resize-none bg-transparent outline-none text-sm placeholder:text-gray-500"
  //               />
  //             </div>
  //           </div>
  //         </div>
  //         <IKUpload
  //           fileName="test-upload.jpg"
  //           onSuccess={onSuccess}
  //           onError={onError}
  //         />
  //       </div>
  //     </IKContext>
  //   </div>
  // );
};

export default CreatePost;

function ImageUploader() {
  const [preview, setPreview] = useState<string | null>(null);
  const [caption, setCaption] = useState<string>("");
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

      const backendResponse = await axios.post(
        "http://localhost:3000/post",
        {
          contentUrls: [
            {
              sequenceNo: 1,
              contentKey: imgResponse.url,
            },
          ],
          caption: caption,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log(backendResponse);
    } catch (error) {
      console.log(error);
    }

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
        <input type="file" accept="image/*" onChange={handleImageChange} />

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

        <input
          type="text"
          placeholder="caption"
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
        />

        <button type="submit">Submit</button>
      </form>
    </div>
  );
}
