import {
  CheckIcon,
  PencilSquareIcon,
  TrashIcon,
} from "@heroicons/react/16/solid";
import { TodosContext, type Itodos } from "../contexts/TodosContext";
import { useContext, useState } from "react";

export default function Todo({ todo }: { todo: Itodos }) {
  const context = useContext(TodosContext);
  // تاكد انه lمش null لاني حطيته ممكن يكون  عشان امرره بسرعة في ال createcontext
  if (!context) {
    return null;
  }
  const { todos, setTodos } = context;
  const [showDeleteDialog, setShowDeleteDialog] = useState(false);
  const [showUpdateDialog, setShowUpdateDialog] = useState(false);
  const [titleInputState, setTitleInputState] = useState(todo.title);
  const [detailsInputState, setDetailsInputState] = useState(todo.details);
  function handleCheckClick(todoId: string) {
    const updatedTodos = 
      todos.map((t) =>
        t.id == todoId ? { ...t, isCompleted: !t.isCompleted } : t, )
    setTodos(updatedTodos);
    localStorage.setItem("todos" , JSON.stringify(updatedTodos))
  }

  function handleDeleteClick(todoId: string) {
    const updatedTodos = todos.filter((t) => t.id !== todoId);
    setTodos(updatedTodos);
    localStorage.setItem("todos" , JSON.stringify(updatedTodos))
    setShowDeleteDialog(false);
  }

function handleUpdateClick(todoId: string) {
  if (!titleInputState.trim()) return;
  const updatedTodos =     todos.map((t) =>
      t.id === todoId
        ? { ...t, title: titleInputState, details: detailsInputState }
        : t
    )
  setTodos(updatedTodos);
  localStorage.setItem("todos" , JSON.stringify(updatedTodos))

  setShowUpdateDialog(false);
}
  return (
    <>
      {showUpdateDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl text-gray-900  ">
            <div className="m-2">
              <label className="flex text-blue-300">العنوان </label>
              <input
                className="w-full flex-1 border border-gray-500 rounded-md p-2 outline-none"
                type="text"
                value={titleInputState}
                onChange={(e) => {
                  setTitleInputState(e.target.value);
                }}
              />
            </div>
            <div className="m-2">
              <label className="flex text-blue-300">التفاصيل </label>
              <input
                className="w-full flex-1 border border-gray-500 rounded-md p-2 outline-none"
                type="text"
                value={detailsInputState}
                onChange={(e) => {
                  setDetailsInputState(e.target.value);
                }}
              />
            </div>
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  setShowUpdateDialog(false);
                  setTitleInputState("");
                  setDetailsInputState("");
                }}
                className="rounded bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300"
              >
                الغاء
              </button>
              <button
                onClick={() => handleUpdateClick(todo.id)}
                className="rounded bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300"
              >
                تعديل
              </button>
            </div>
          </div>
        </div>
      )}

      {showDeleteDialog && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-lg bg-white p-6 shadow-xl text-gray-900">
            <h2 className="text-xl font-bold mb-2">
              {" "}
              هل انت متأكد من رغبتك بالحذف ؟
            </h2>
            <p className="text-gray-700 mb-4">
              اذا قمت بحذفه فلن تتمكن من استرجاعه{" "}
            </p>

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setShowDeleteDialog(false)}
                className="rounded bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300"
              >
                إغلاق
              </button>
              <button
                onClick={() => handleDeleteClick(todo.id)}
                className="rounded bg-gray-200 px-4 py-2 text-sm font-medium text-gray-800 hover:bg-gray-300"
              >
                حذف
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="w-full bg-blue-600 text-white p-2 mt-5 rounded-lg shadow-md transition-all duration-400 hover:scale-y-130 hover:shadow-2xl grid grid-cols-2 gap-4  ">
        {/*  col-1 */}
        <div className="flex flex-col">
          <h1
    className={`font-bold text-lg transition-all ${
      todo.isCompleted ? "line-through  opacity-50" : "text-white"
    }`}
  >
    {todo.title}
  </h1>
          <p>{todo.details}</p>
        </div>

        {/*  col-2 */}
        <div className="flex  items-center justify-center">
          <div dir="ltr" className="flex gap-4">
            {/* Delete Button icon */}
            <button
              className="flex items-center justify-center p-2 bg-red-300 hover:bg-red-700 text-white rounded-full transition-colors shadow-sm"
              onClick={() => {
                setShowDeleteDialog(true);
              }}
            >
              <TrashIcon className="size-5 stroke-2" />
            </button>

            {/* update Button Icon */}
            <button
              className="flex items-center justify-center p-2 bg-blue-300 hover:bg-blue-700 text-white rounded-full transition-colors shadow-sm"
              onClick={() => {
                setShowUpdateDialog(true);
              }}
            >
              <PencilSquareIcon className="size-5 stroke-2" />
            </button>

            {/* yes button icon */}
            <button
              className={`flex items-center justify-center p-2 text-white rounded-full transition-colors shadow-sm  ${
                todo.isCompleted
                  ? "bg-green-600 hover:bg-green-700"
                  : "bg-gray-300 hover:bg-gray-400  "
              }`}
              onClick={() => handleCheckClick(todo.id)}
            >
              <CheckIcon className="size-5 stroke-[2.5]" />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
