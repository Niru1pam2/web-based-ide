import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { signIn } from "@/lib/auth";
import { Chrome, Github } from "lucide-react";

export default function SignInForm() {
  async function handleGoogleSignIn() {
    "use server";
    await signIn("google");
  }

  async function handleGithubSignIn() {
    "use server";
    await signIn("github");
  }

  return (
    <Card className="w-full max-w-md">
      <CardHeader className="space-y-1">
        <CardTitle className="text-2xl font-bold text-center">
          Sign In
        </CardTitle>
        <CardDescription className="text-center text-muted-foreground">
          Choose your preferred sign-in method
        </CardDescription>
      </CardHeader>

      <CardContent className="grid gap-4 items-center justify-center">
        <form action={handleGoogleSignIn}>
          <Button>
            <Chrome className="size-4" />
            Sign in with Google
          </Button>
        </form>

        <form action={handleGithubSignIn}>
          <Button>
            <Github className="size-4" />
            Sign in with Github
          </Button>
        </form>
      </CardContent>

      <CardFooter>
        <p className="text-sm text-center text-muted-foreground">
          By signing in, you agree to our Terms of Service and Privacy Policy.
        </p>
      </CardFooter>
    </Card>
  );
}
