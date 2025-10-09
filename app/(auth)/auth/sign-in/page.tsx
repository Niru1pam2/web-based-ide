import SignInForm from "@/features/auth/components/SignInForm";
import Image from "next/image";

export default function SignInPage() {
  return (
    <>
      <Image src={"/logo.svg"} alt="logo_image" height={300} width={300} />
      <SignInForm />
    </>
  );
}
