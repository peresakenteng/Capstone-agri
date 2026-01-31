import React from "react";
import { useQuery } from "convex/react";
import { api } from "../../convex/_generated/api";

const Home = () => {
  const tasks = useQuery(api.tasks.get);

  return (
    <div className="w-screen flex  items-center justify-around">
      <div>Tasks</div>
      <div>
        {tasks?.map(({ _id, text }) => (
          <div key={_id}>{text}</div>
        ))}
      </div>
    </div>
  );
};

export default Home;
