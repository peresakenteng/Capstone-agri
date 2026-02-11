import React from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";
import { Button } from "@/components/ui/button";

const Home = () => {
  const tasks = useQuery(api.tasks.get);

  return (
    <div className="w-screen flex  items-center justify-around">
      <div>Tasks</div>
      <Button className="w-20">Login</Button>
      <div>
        {tasks?.map(({ _id, text }) => (
          <div key={_id}>{text}</div>
        ))}
      </div>
    </div>
  );
};

export default Home;
