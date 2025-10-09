import { ModeToggle } from "@/components/ModeToggle";
import UserButton from "@/features/auth/components/UserButton";
import Link from "next/link";

const navigationItems = [
  {
    name: "Docs",
    href: "/docs",
  },
  {
    name: "API",
    href: "/api",
  },
  {
    name: "New",
    href: "/new",
  },
];

export default function Header() {
  return (
    <div className="sticky top-0 left-0 right-0 z-50 border-b bg-background/95 backdrop-blur-[backdrop-filter]:bg-backgrouund/60">
      <div className="container flex min-h-16 items-center mx-auto px-4 md:px-6 lg:px-8">
        <Link href={"/"} className="flex items-center space-x-2 mr-4">
          Web D.E
        </Link>

        <nav className="flex items-center gap-4 ml-4">
          {navigationItems.map((item, idx) => (
            <Link href={item.href} key={idx}>
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="ml-auto flex items-center justify-center gap-2">
          <ModeToggle />
          <UserButton />
        </div>
      </div>
    </div>
  );
}
