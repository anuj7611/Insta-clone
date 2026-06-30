import LoginForm from "@/components/auth/forms/login";

const LoginPage = () => {
  const logoUrl =
    "https://static.cdninstagram.com/rsrc.php/yO/r/Ny6hrBVLYjl.webp";
  const sideImage =
    "https://static.cdninstagram.com/rsrc.php/yN/r/-erGonz07kB.webp";

  const SidePanel = () => {
    return (
      <div className="p-10 flex flex-col justify-center gap-6">
        <div>
          <img src={logoUrl} alt="Instagram Logo" width={64} height={64} />
        </div>
        <div className=" flex flex-col items-center">
          <h1 className="text-3xl text-center font-medium leading-12">
            See everyday moments from <br />
            your{" "}
            <span className="bg-linear-to-r from-orange-500 via-red-600 to-purple-500 bg-clip-text text-transparent ">
              close friends.
            </span>
          </h1>
          <img
            src={sideImage}
            alt="Instagram Side"
            width={450}
            height={450}
            className="text-center"
          />
        </div>
      </div>
    );
  };

  return (
    <div className="h-screen w-full grid grid-cols-2">
      <SidePanel />
      <LoginForm />
    </div>
  );
};

export default LoginPage;
