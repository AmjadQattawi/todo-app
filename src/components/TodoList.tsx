import { useState } from "react";
import Todo from "../Todo";


  export interface Itodos {
    id:string;
    title:string;
    details:string;
    isCompleted:boolean;
  }
  const initialTodos : Itodos[] = [
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"likjdkl" , isCompleted:false},
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"likjdkl" , isCompleted:false},
    {id:crypto.randomUUID(), title:"قراءة كتاب" , details:"sgkjlkj" , isCompleted:false},
  ]
 

export default function TodoList() {
  const [todos,setTodos] = useState(initialTodos)
  const [titleInput , setTitleInput] = useState("")
  // const todosJSX = todos.map(  (t)=>{
  //   return <Todo key={t.id} todo={t}/>
  // }  )

  function handleAddClick(){
    setTodos( [...todos , {id:crypto.randomUUID() , title:titleInput, details:"", isCompleted:false} ] )
    setTitleInput("")
  }

      function handleCheckClick(todoId:string){
        setTodos( todos.map( (t)=>( t.id == todoId ? { ...t, isCompleted: !t.isCompleted } : t ) )  )
          }

  return (
    <div className="w-full max-w-md min-h-125  bg-white flex  items-center flex-col p-3  rounded-md ">
      <h1 className="text-3xl font-bold">مهامي</h1>

      {/* hr */}
      <div className="w-full h-px bg-gray-300 mt-3"></div>

      {/* Filter button  */}
      <div dir="ltr" className="mt-3">
        <button className="rounded-s-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
          غير منجز
        </button>
        <button className="-ms-px border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
          منجز
        </button>
        <button className="-ms-px rounded-e-sm border border-gray-200 px-3 py-2 font-medium text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900 focus:z-10 focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-white focus:outline-none disabled:pointer-events-auto disabled:opacity-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800 dark:hover:text-white dark:focus:ring-offset-gray-900">
          الكل
        </button>
      </div>
      {/* End Filter button  */}

      {/* call Todo */}


     {/* {todosJSX} */}
     {todos.map(  (t)=>{
    return <Todo key={t.id} todo={t} handleCheck={handleCheckClick}/>
      }  )}
      {/* End call Todos */}

      <div className="flex m-5 w-full gap-2">
        <input
          type="text"
          placeholder="عنوان المهمة"
          className="flex-1 border border-gray-300 rounded-md p-2 outline-none"
          value={titleInput}
          onChange={  (e)=>{
            setTitleInput(e.target.value)
          } }
        />
        <button className="w-1/4 bg-red-700 hover:bg-red-800 text-white rounded-md p-2"
        onClick={  ( ()=>{
          handleAddClick();
        } ) }
        >
          إضافة
        </button>
      </div>

    </div>
  );
}
