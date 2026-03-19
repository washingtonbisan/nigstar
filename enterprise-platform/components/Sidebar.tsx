import { currentUser } from "@clerk/nextjs/server";
import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { SignInButton, SignUpButton } from "@clerk/nextjs";
import { Button } from "./ui/button";

async function Sidebar() {
  const authUser = await currentUser();

  if (!authUser) return <UnAuthenticatedSidebar />;
  return <div></div>;
}

export default Sidebar;

const UnAuthenticatedSidebar = () => (
  <div className="sticky top-20">
    <Card className="w-60">
      <CardHeader>
        <CardTitle className="text-center text-xl font-semibold">
          Welcome Back!
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-center text-muted-foreground mb-4">
          Login to access your profile and connect with others.
        </p>

        <SignInButton mode="modal">
          <Button className="w-full" variant="outline">
            {/* <Button className="w-full" variant="outlin"> */}
            Login
          </Button>
        </SignInButton>
        {/* <SignUpButton mode="modal"> */}
        <SignUpButton>
          <Button className="w-full mt-2" variant="default">
            Sign Up
          </Button>
        </SignUpButton>
      </CardContent>
    </Card>
  </div>
);
