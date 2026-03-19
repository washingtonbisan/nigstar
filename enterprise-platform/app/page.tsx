// import {
//   ClerkProvider,
//   Show,
//   SignInButton,
//   SignUpButton,
//   UserButton,
// } from "@clerk/nextjs";
// import { Button } from "@/components/ui/button";
// import ModeToggle from "@/components/ModeTuggle";

import { prisma } from "@/lib/prisma";
export default async function Home() {
  await prisma;

  return <h1> Home page Content</h1>;
}
