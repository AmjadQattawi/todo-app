import { useContext, useMemo, useState } from "react";
import Todo from "./Todo";
import { TodosContext } from "../contexts/TodosContext";

export default function TodoList() {
  const [titleInput, setTitleInput] = useState("");
  const [displayTodosType, setDisplayTodosType] = useState<
    "all" | "completed" | "notCompleted"
  >("all");
  const context = useContext(TodosContext);

  if (!context) return null;
  const { todos, setTodos } = context;

  let todosToBeRendered = todos;
  
  const completedTodos = useMemo (  ()=>{
    console.log("hi")
    return todos.filter( (t)=> {return t.isCompleted  } )
  } , [todos]  )


  const notCompletedTodos = useMemo ( ()=>{
    return todos.filter( (t)=>{return !t.isCompleted} )
  } , [todos] )

 if (displayTodosType === "completed") {
  todosToBeRendered = completedTodos;
} else if (displayTodosType === "notCompleted") {
  todosToBeRendered = notCompletedTodos;
} else {
  todosToBeRendered = todos;
}

  function handleAddClick() {
    if (!titleInput.trim()) return;
    const updatedTodos = [
      ...todos,
      {
        id: crypto.randomUUID(),
        title: titleInput,
        details: "",
        isCompleted: false,
      },
    ];
    setTodos(updatedTodos);
    setTitleInput("");
  }

  function changeDisplayedType(type: "all" | "completed" | "notCompleted") {
    setDisplayTodosType(type);
  }

  return (
    <div className="w-full max-w-md min-h-[25vh]  bg-white flex flex-col p-4 rounded-md shadow-lg">
      <h1 className="text-3xl font-bold text-center">مهامي</h1>

      {/* line */}
      <div className="w-full h-px bg-gray-300 my-3"></div>

      {/* filtration buttons */}
      <div dir="ltr" className="flex justify-center mb-3">
        <button
          className={`rounded-s-sm border border-gray-200 px-3 py-2 font-medium transition-colors ${
            displayTodosType === "notCompleted"
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => changeDisplayedType("notCompleted")}
        >
          غير منجز
        </button>

        <button
          className={`-ms-px border border-gray-200 px-3 py-2 font-medium transition-colors ${
            displayTodosType === "completed"
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => changeDisplayedType("completed")}
        >
          منجز
        </button>

        <button
          className={`-ms-px rounded-e-sm border border-gray-200 px-3 py-2 font-medium transition-colors ${
            displayTodosType === "all"
              ? "bg-blue-600 text-white"
              : "text-gray-700 hover:bg-gray-200"
          }`}
          onClick={() => changeDisplayedType("all")}
        >
          الكل
        </button>
      </div>

      {/* 🔹 قائمة المهام داخل الـ container القابل للتمرير */}
      <div className="w-full flex-1 overflow-y-auto flex flex-col gap-2 px-1">
        {todosToBeRendered.length === 0 ? (
          <p className="text-center text-gray-400 my-auto">لا توجد مهام</p>
        ) : (
          todosToBeRendered.map((t) => <Todo key={t.id} todo={t} />)
        )}
      </div>

      {/* حقل الإدخال وزر الإضافة */}
      <div className="flex pt-3 mt-2 border-t border-gray-200 w-full gap-2">
        <input
          type="text"
          placeholder="عنوان المهمة"
          className="flex-1 border border-gray-300 rounded-md p-2 outline-none focus:border-blue-600 text-sm"
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddClick()}
        />
        <button
          className="w-1/4 bg-red-700 hover:bg-red-800 text-white rounded-md p-2 text-sm font-medium transition-colors disabled:bg-gray-300 disabled:text-gray-500 disabled:cursor-not-allowed"
          onClick={handleAddClick}
          disabled={titleInput.length == 0}
        >
          إضافة
        </button>
      </div>
    </div>
  );
}
