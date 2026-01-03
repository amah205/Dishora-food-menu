import React from "react";
import { Link } from "react-router-dom";
import SearchOrder from "../features/cart/SearchOrder";
import UserName from "../features/user/UserName";

function Header() {
  return (
    <header className="bg-yellow-500 sm:px-6 flex justify-between  text-white p-4 uppercase px-4 py-3 border-b border-stone-200">
      <Link to="/" className="tracking-widest">
        Fast React Pizza Co
      </Link>
      <SearchOrder />

      <UserName />
    </header>
  );
}

export default Header;
