import { useConvexAuth, useQuery } from "convex/react";
import { useClerk } from "@clerk/clerk-react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";
import { useNavigate } from "react-router";

const Home = () => {
  const tasks = useQuery(api.tasks.get);
  const navigate = useNavigate();
  const { isAuthenticated } = useConvexAuth();
  const { signOut } = useClerk();

  const handleAuthClick = () => {
    if (isAuthenticated) {
      signOut(); //() => navigate("/auth/sign-in")
    } else {
      navigate("/auth/sign-in");
    }
  };

  return (
    <div className="w-full min-w-0 flex gap-24 items-center justify-around">
      <div>Tasks</div>
      <Button className="w-20" onClick={() => navigate("/app")}>
        Login
      </Button>
      <div>
        {tasks?.map(({ _id, text }) => (
          <div key={_id}>{text}</div>
        ))}
      </div>
      <div>
        <button
          className="bg-stone-500 hover:bg-stone-600 border border-gray-400 hover:border-gray-500 text-white py-2 px-4 rounded-md"
          onClick={handleAuthClick}
        >
          {isAuthenticated ? "Sign out" : "Login"}
        </button>
      </div>
    </div>
  );
};

export default Home;
