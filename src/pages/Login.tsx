import React from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Link } from "react-router-dom";
import { ShineBorder } from "@/registry/magicui/shine-border";

const Login = () => {
  return (
    <div className="min-h-[70vh] w-full flex items-center justify-center px-4">
      <ShineBorder shineColor={["#A07CFE", "#FE8FB5", "#FFBE7B"]} className="w-full max-w-sm">
        <Card className="relative w-full overflow-hidden">
          <CardHeader>
            <CardTitle>Login</CardTitle>
            <CardDescription>Enter your credentials to continue</CardDescription>
          </CardHeader>
          <CardContent>
            <form className="grid gap-4">
              <div className="grid gap-2">
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="name@example.com" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="password">Password</Label>
                <Input id="password" type="password" />
              </div>
              <Button type="submit" className="w-full">Sign In</Button>
            </form>
          </CardContent>
          <CardFooter className="text-sm">
            <span className="text-muted-foreground">Don't have an account?</span>
            <Link className="ml-2 underline" to="/signup">Sign up</Link>
          </CardFooter>
        </Card>
      </ShineBorder>
    </div>
  );
};

export default Login;
