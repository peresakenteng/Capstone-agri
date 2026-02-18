import Auth from "./auth";

const Login = ({ flow }: { flow: "signin" | "signup" }) => {
  return (
    <div className="w-screen">
      <Auth flow={flow} />
    </div>
  );
};

export default Login;
