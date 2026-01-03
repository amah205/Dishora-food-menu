import React from "react";
import CreateUser from "../features/user/CreateUser";
import { useSelector } from "react-redux";
import Button from "./Button";

function Home() {
  const username = useSelector((state) => state.user.username);

  return (
    <div className="my-10 text-center sm:my-16 px-4 ">
      <h1 className="font-semi-bold  text-xl mb-8 md:text-3xl ">
        The best pizza.
        <br />
        <span className="text-yellow-500">
          Straight out of the oven, straight to you.
        </span>
      </h1>

      {username === "" ? (
        <CreateUser />
      ) : (
        <Button variant="primary" to="/menu">
          continue Ordering {username}!
        </Button>
      )}
    </div>
  );
}

export default Home;
