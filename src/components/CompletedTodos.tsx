import { useContext } from "react";
import { TodosContext } from "../contexts/TodosContext";
import Todo from "./Todo";

export default function CompletedTodos() {
  const context = useContext(TodosContext);
  // تاكد انه lمش null لاني حطيته ممكن يكون  عشان امرره بسرعة في ال createcontext
  if (!context) {
    return null;
  }
  const { todos } = context;

  const completedList = todos.filter((t) => t.isCompleted);
  return (
    <div className="w-full flex flex-col gap-2">
      {completedList.length === 0 ? (""      ) : (
        completedList.map((t) => <Todo key={t.id} todo={t} />)
      )}
    </div>
  );
}
