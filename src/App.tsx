import { useState } from "react";
import "./App.css";
import TodoList from "./components/TodoList";
import { TodosContext, type Itodos } from "./contexts/TodosContext";
import { Route, Routes } from "react-router-dom";
import TodosLayout from "./components/TodosLayout";
import CompletedTodos from "./components/CompletedTodos";

  const initialTodos : Itodos[] = [
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"likjdkl" , isCompleted:false},
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"likjdkl" , isCompleted:false},
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"sgkjlkj" , isCompleted:false},
  ]
  

function App() {
    const [todos,setTodos] = useState(initialTodos)

  return (
    <div
      dir="rtl"
      className="w-screen h-screen pt-5 pb-5  bg-black flex justify-center items-center   "
    >
    <TodosContext.Provider value={{todos , setTodos}}>

<Routes>
      {/* المسار الأب يحمل الـ Layout الثابت */}
      <Route path="/" element={<TodosLayout />}>
        {/* إذا كان الرابط الأساسي '/' يعرض كل المهام */}
        <Route index element={<TodoList />} />
        
        {/* إذا كان الرابط '/completed' يعرض المهام المنجزة */}
        <Route path="completed" element={<CompletedTodos/>} />
      </Route>
    </Routes>
      </TodosContext.Provider>
    </div>
  );
}

export default App;
