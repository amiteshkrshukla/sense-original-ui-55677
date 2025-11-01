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
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MagicCard } from "@/registry/magicui/magic-card";
import { useTheme } from "next-themes";
import { useLocation, Link } from "react-router-dom";
import { WavyBackground } from "@/components/ui/wavy-background";

const Auth = () => {
  const location = useLocation();
  const defaultTab = location.pathname.includes("signup") ? "signup" : "login";
  const { theme } = useTheme();
  // Use a site-accented gradient color (sky/teal tint) to match the homepage vibe
  const gradientColor = theme === "dark" ? "#0ea5e980" : "#0ea5e980"; // sky-500 with alpha

  return (
    <WavyBackground className="w-full min-h-screen">
      <div className="w-full flex items-center justify-center px-4">
        <Card className="w-full max-w-md border-none p-0 shadow-none">
          <MagicCard gradientColor={gradientColor} className="p-0">
          <CardHeader className="border-border border-b p-4 [.border-b]:pb-4 bg-gradient-to-r from-slate-900 via-slate-900/70 to-black text-white">
            <CardTitle>Welcome</CardTitle>
            <CardDescription>Login or create a new account</CardDescription>
          </CardHeader>
          <CardContent className="p-4">
            <Tabs defaultValue={defaultTab} className="w-full">
              <TabsList className="grid w-full grid-cols-2 bg-transparent">
                <TabsTrigger value="login" className="data-[state=active]:text-sky-500">Login</TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:text-sky-500">Sign up</TabsTrigger>
              </TabsList>

              <TabsContent value="login" className="mt-6">
                <form className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="login-email">Email</Label>
                    <Input id="login-email" type="email" placeholder="name@example.com" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="login-password">Password</Label>
                    <Input id="login-password" type="password" />
                  </div>
                  <Button type="submit" className="w-full">Sign In</Button>
                </form>
              </TabsContent>

              <TabsContent value="signup" className="mt-6">
                <form className="grid gap-4">
                  <div className="grid gap-2">
                    <Label htmlFor="signup-name">Name</Label>
                    <Input id="signup-name" placeholder="Your name" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="signup-email">Email</Label>
                    <Input id="signup-email" type="email" placeholder="name@example.com" />
                  </div>
                  <div className="grid gap-2">
                    <Label htmlFor="signup-password">Password</Label>
                    <Input id="signup-password" type="password" />
                  </div>
                  <Button type="submit" className="w-full">Create account</Button>
                </form>
              </TabsContent>
            </Tabs>
          </CardContent>
          <CardFooter className="border-border border-t p-4 [.border-t]:pt-4 text-sm flex items-center justify-between">
            <span className="text-muted-foreground">Need to switch?</span>
            {defaultTab === "login" ? (
              <Link className="underline" to="/signup">Go to sign up</Link>
            ) : (
              <Link className="underline" to="/login">Go to login</Link>
            )}
          </CardFooter>
          </MagicCard>
        </Card>
      </div>
    </WavyBackground>
  );
};

export default Auth;
