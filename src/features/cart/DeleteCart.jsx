import React from "react";
import Button from "../../ui/Button";
import { useDispatch } from "react-redux";
import { deleteItem } from "./cartSlice";

function DeleteCart({ pizzaId }) {
  const dispatch = useDispatch();

  return (
    <Button
      type="button"
      variant="small"
      onClick={() => dispatch(deleteItem(pizzaId))}
    >
      Delete
    </Button>
  );
}

export default DeleteCart;
