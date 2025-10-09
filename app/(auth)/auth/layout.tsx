import { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="flex justify-center items-center h-screen flex-col bg-zinc-800 space-y-6">
      {children}
    </main>
  );
}
