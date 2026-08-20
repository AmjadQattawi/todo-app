import { useEffect, useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import { TodosContext, type Itodos } from "./contexts/TodosContext";

function App() {
  // قراءة البيانات المحفوظة مسبقاً (Lazy Initialization)
  const [todos, setTodos] = useState<Itodos[]>(() => {
    const storageTodos = localStorage.getItem("todos");
    return storageTodos ? JSON.parse(storageTodos) : [];
  });

  // مزامنة أي تحديث على todos مع localStorage تلقائياً
  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  return (
    <div
      dir="rtl"
      className="w-screen min-h-screen p-5 bg-black flex justify-center items-center"
    >
      <TodosContext.Provider value={{ todos, setTodos }}>
        <TodoList />
      </TodosContext.Provider>
    </div>
  );
}

export default App;