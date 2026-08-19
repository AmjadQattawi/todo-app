  import {
    CheckIcon,
    PencilSquareIcon,
    TrashIcon,
  } from "@heroicons/react/16/solid";
  import { TodosContext, type Itodos } from "../contexts/TodosContext";
  import { useContext } from "react";

  export default function Todo({ todo }: { todo: Itodos }) {

    const context = useContext(TodosContext);
    // تاكد انه lمش null لاني حطيته ممكن يكون  عشان امرره بسرعة في ال createcontext
    if (!context) {
      return null; 
    }
    const { todos, setTodos } = context;


      function handleCheckClick(todoId:string) {
      setTodos(
        todos.map((t) =>
          t.id == todoId ? { ...t, isCompleted: !t.isCompleted } : t,
        ),
      );
    }

    function handleDeleteClick(todoId: string) {
    setTodos(todos.filter((t) => t.id !== todoId));
  }


    return (
      <div className="w-full bg-blue-600 text-white p-2 mt-5 rounded-lg shadow-md transition-all duration-400 hover:scale-y-130 hover:shadow-2xl grid grid-cols-2 gap-4  ">
        {/*  col-1 */}
        <div className="flex flex-col">
          <h1>{todo.title}</h1>
          <p>{todo.details}</p>
        </div>

        {/*  col-2 */}
        <div className="flex  items-center justify-center">
          <div dir="ltr" className="flex gap-4">
            <button className="flex items-center justify-center p-2 bg-red-300 hover:bg-red-700 text-white rounded-full transition-colors shadow-sm" 
              onClick={()=>{
                handleDeleteClick(todo.id);
              }}
              >
              <TrashIcon className="size-5 stroke-2" />
            </button>

            <button className="flex items-center justify-center p-2 bg-blue-300 hover:bg-blue-700 text-white rounded-full transition-colors shadow-sm">
              <PencilSquareIcon className="size-5 stroke-2" />
            </button>

            <button
              className={`flex items-center justify-center p-2 text-white rounded-full transition-colors shadow-sm ${
                todo.isCompleted
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-300 hover:bg-gray-400"
              }`}
              onClick={() => handleCheckClick(todo.id)}
            >
              <CheckIcon className="size-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    );
  }
