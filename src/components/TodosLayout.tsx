import { useContext, useState } from "react";
import { Link, Outlet } from "react-router-dom";
import { TodosContext } from "../contexts/TodosContext";

export default function TodosLayout() {
      const [titleInput, setTitleInput] = useState("");
      const context = useContext(TodosContext);
    
      if (!context) return null;
      const { todos, setTodos } = context;
      function handleAddClick() {
        if (!titleInput.trim()) return;
        setTodos([
          ...todos,
          {
            id: crypto.randomUUID(),
            title: titleInput,
            details: "",
            isCompleted: false,
          },
        ]);
        setTitleInput("");
      }
  return (
    <div className="w-full max-w-md min-h-125 bg-white flex items-center flex-col p-3 rounded-md shadow-lg">
      <h1 className="text-3xl font-bold">مهامي</h1>

      {/* hr */}
      <div className="w-full h-px bg-gray-300 mt-3"></div>

      {/* أزرار التنقل (تستخدم المسارات النسبية) */}
      {/* <div dir="ltr" className="mt-3 flex">
        <Link
          to="completed"
          className="border border-gray-200 px-3 py-2 font-medium text-gray-700 hover:bg-gray-100"
        >
          منجز
        </Link>
        <Link
          to="."
          className="border border-gray-200 px-3 py-2 font-medium text-gray-700 hover:bg-gray-100"
        >
          الكل
        </Link>
      </div> */}



      {/* Filter button  */}
      <div dir="ltr" className="mt-3">
        <button className="rounded-s-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
          غير منجز
        </button>
        <button className="-ms-px border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
          <Link
           to=  "completed">منجز</Link>
        </button>
        <button className="-ms-px rounded-e-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
         <Link
          to=".">الكل</Link>
         
        </button>
      </div>















      {/* المحتوى المتغير (سيظهر مكانه TodoList أو CompletedTodos حسب الرابط) */}
      <Outlet />



      {/* حقل الإدخال وزر الإضافة */}
            <div className="flex my-5 w-full gap-2">
        <input
          type="text"
          placeholder="عنوان المهمة"
          className="flex-1 border border-gray-300 rounded-md p-2 outline-none"
          value={titleInput}
          onChange={(e) => setTitleInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAddClick()}
        />
        <button
          className="w-1/4 bg-red-700 hover:bg-red-800 text-white rounded-md p-2"
          onClick={handleAddClick}
        >
          إضافة
        </button>
      </div>
    </div>
  );
}