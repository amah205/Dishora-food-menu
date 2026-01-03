import React from "react";
import { Link, useNavigate } from "react-router-dom";

function LinkButton({ children, to }) {
  const navigate = useNavigate();

  const className = "text-sm text-blue-500 hover:text-blue-600 hover:underline";

  // Go back
  if (to === "-1") {
    return (
      <button type="button" className={className} onClick={() => navigate(-1)}>
        {children}
      </button>
    );
  }

  // Normal link
  return (
    <Link to={to} className={className}>
      {children}
    </Link>
  );
}

export default LinkButton;
