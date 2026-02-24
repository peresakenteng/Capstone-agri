import Auth from "./auth";

const Login = ({ flow }: { flow: "signin" | "signup" }) => {
  return (
    <div className="min-h-screen w-full flex items-center justify-center">
      <Auth flow={flow} />
    </div>
  );
};

export default Login;
