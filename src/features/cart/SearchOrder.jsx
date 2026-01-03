import React from "react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function SearchOrder() {
  const [query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query) return;
    navigate(`/order/${query}`);
    setQuery("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        placeholder="search Order"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        className="rounded-full focus:outline-none focus:ring-opacity-50 focus:ring focus:ring-yellow-500 transition-all duration-300 bg-yellow-100 px-4 py-2 w-28 sm:w-64 sm:focus:w-72 text-sm placeholder:text-stone-400"
      />{" "}
    </form>
  );
}

export default SearchOrder;
