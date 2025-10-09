import { ReactNode } from "react";
import Header from "./_components/Header";
import Footer from "./_components/Footer";

export default function HomeLayout({ children }: { children: ReactNode }) {
  return (
    <>
      {/* header */}
      <Header />

      {/* main */}
      <main className=" px-4 md:px-6 lg:px-8">{children}</main>
      {/* footer */}
      <Footer />
    </>
  );
}
