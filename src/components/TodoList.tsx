import { useContext, useState } from "react";
import Todo from "./Todo";
import { TodosContext } from "../contexts/TodosContext";

export default function TodoList() {
  const context = useContext(TodosContext);

  if (!context) return null;
  const { todos, setTodos } = context;



  return (
    <div className="w-full flex flex-col items-center">
      {/* قائمة المهام */}
      <div className="w-full flex flex-col gap-2">
        {todos.map((t) => (
          <Todo key={t.id} todo={t} />
        ))}
      </div>


    </div>
  );
}