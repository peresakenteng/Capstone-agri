import { SignIn, SignUp } from "@clerk/clerk-react";

export default function Auth({ flow }: { flow: "signin" | "signup" }) {
  return (
    <div>
      {flow === "signin" ? (
        <SignIn
          routing="virtual"
          signUpUrl="/auth/sign-up"
          fallbackRedirectUrl="/app/dashboard"
        />
      ) : (
        <SignUp routing="virtual" signInUrl="/auth/sign-in" />
      )}
    </div>
  );
}
