import {
  CardHeader,
  CardContent,
  CardFooter,
  CardTitle,
  CardDescription,
  Card,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { type RegisterFormData, registerSchema } from "@/lib/schema";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { DatePicker } from "@/components/common/date-picker";
import { Label } from "@/components/ui/label";
import { useState } from "react";

const RegisterForm = () => {
  const [dateOfBirth, setDateOfBirth] = useState(new Date());

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = (data: RegisterFormData) => {
    console.log("form Data:", data);
  };

  return (
    <Card className="flex justify-center w-full items-center p-15">
      <CardHeader className="w-full flex flex-col justify-center items-center">
        <CardTitle className="text-3xl  font-medium">
          Get started on Instagram
        </CardTitle>
        <CardDescription className="text-center text-sm">
          Sign up to see photos and videos from your friends.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form
          className="flex flex-col gap-4 text-gray-800  "
          onSubmit={handleSubmit(onSubmit)}
        >
          <div>
            <Label htmlFor="email" className="text-xl">
              Mobile number or email address
            </Label>
            <Input
              {...register("email")}
              id="email"
              type="text"
              placeholder="Mobile number or email address"
              className="p-6 placeholder:text-sm text-3xl"
              size={35}
            />
            {errors.email && (
              <p className="text-red-500">{errors.email.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="password" className="text-xl">
              Password
            </Label>
            <Input
              {...register("password")}
              type="password"
              id="password"
              placeholder="password"
              className="p-6 placeholder:text-sm text-sm"
              size={35}
            />
            {errors.password && (
              <p className="text-red-500">{errors.password.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="dob" className="text-xl">
              Date Of Birth
            </Label>
            <DatePicker date={dateOfBirth} setDate={setDateOfBirth} />
          </div>
          <div>
            <Label htmlFor="fullName" className="text-xl">
              Full name
            </Label>
            <Input
              {...register("fullname")}
              type="text"
              id="fullName"
              placeholder="Full name"
              className="p-6 placeholder:text-sm text-sm"
              size={35}
            />
            {errors.fullname && (
              <p className="text-red-500">{errors.fullname.message}</p>
            )}
          </div>
          <div>
            <Label htmlFor="username" className="text-xl">
              Username
            </Label>
            <Input
              {...register("username")}
              type="text"
              id="username"
              placeholder="Username"
              className="p-6 placeholder:text-sm text-sm"
              size={35}
            />
            {errors.username && (
              <p className="text-red-500">{errors.username.message}</p>
            )}
          </div>
          <Button
            className="w-full rounded-full p-5 text-sm font-medium"
            variant={"default"}
          >
            Submit
          </Button>
          <Button
            className="w-full rounded-full text-sm p-5  "
            size={"lg"}
            variant={"ghost"}
          >
            I already have an account
          </Button>
        </form>
      </CardContent>
      <CardFooter></CardFooter>
    </Card>
  );
};

export default RegisterForm;
