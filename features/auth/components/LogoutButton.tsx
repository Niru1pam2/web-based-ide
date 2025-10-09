"use client";

import { Button } from "@/components/ui/button";
import { LogOut } from "lucide-react";
import { signOut } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function LogoutButton() {
  const router = useRouter();

  const onLogout = async () => {
    await signOut();
    router.refresh();
  };

  return (
    <Button className="cursor-pointer" variant={"ghost"} onClick={onLogout}>
      <LogOut className="size-4" />
      Logout
    </Button>
  );
}
