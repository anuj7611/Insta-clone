import {
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  Card,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";
import axios, { AxiosError } from "axios";
import { BACKEND_API_URL } from "@/lib/utils";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/hooks/use-auth";

type LoginFormInputs = {
  email: string;
  password: string;
};

const LoginForm = () => {
  const {session} = useAuth();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormInputs>();

  const navigate = useNavigate();

  const handleLogin = handleSubmit(async ({ email, password }) => {
    try {
      console.log(email, password);

      const response = await axios.post(`${BACKEND_API_URL}/auth/login`, {
        email: email,
        password: password,
      });
      toast.success("Loged In Successfully");
      console.log(response);

      const token: string = response.data.token;

      await localStorage.setItem("token", token);
      await session.refreshSession(token)
      navigate("/home")
    } catch (error) {
      if (error instanceof AxiosError) {
        toast.error(error.response?.data.message);
      } else {
        // @ts-expect-error
        toast.error(error.message);
      }
    }
  });

  return (
    <Card className="flex justify-center p-10">
      <CardHeader>
        <CardTitle className="text-xl font-medium">
          Log in to Instagram
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleLogin} className="flex w-full flex-col gap-4">
          <div>
            <Input
              {...register("email", { required: "Email is required" })}
              type="text"
              placeholder="Mobile number, username or email address"
              className="p-6 placeholder:text-sm text-sm"
              size={64}
            />
            {errors.email && (
              <span className="text-red-600 p-2">{errors.email.message}</span>
            )}
          </div>
          <div>
            <Input
              {...register("password", { required: "Password is required" })}
              type="password"
              placeholder="password"
              className="p-6 placeholder:text-sm text-sm"
              size={64}
            />
            {errors.password && (
              <span className="text-red-600 p-2">
                {errors.password.message}
              </span>
            )}
          </div>
          <Button
            className="w-full rounded-full p-5 text-sm font-medium"
            variant={"default"}
          >
            Log in
          </Button>
          <Button
            className="w-full rounded-full text-xs p-4"
            size={"lg"}
            variant={"ghost"}
          >
            forgotten password?
          </Button>
        </form>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

export default LoginForm;
