import "./App.css";
import TodoList from "./components/TodoList";
function App() {
  return (
    <div
      dir="rtl"
      className="w-screen h-screen pt-5 pb-5  bg-black flex justify-center items-center   "
    >
      <TodoList />
    </div>
  );
}

export default App;
