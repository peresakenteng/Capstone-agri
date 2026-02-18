import { SignIn, SignUp } from "@clerk/clerk-react";

export default function Auth({ flow }: { flow: "signin" | "signup" }) {
  return (
    <div style={{ maxWidth: "400px", margin: "auto", padding: "2rem" }}>
      {flow === "signin" ? (
        <SignIn routing="virtual" signUpUrl="/auth/sign-up" />
      ) : (
        <SignUp routing="virtual" signInUrl="/auth/sign-in" />
      )}
    </div>
  );
}
