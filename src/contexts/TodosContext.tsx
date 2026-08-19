import { createContext, type Dispatch, type SetStateAction } from "react";

export interface Itodos {
  id: string;
  title: string;
  details: string;
  isCompleted: boolean;
}

export interface ItodosContext {
  todos: Itodos[];
  setTodos:Dispatch<SetStateAction<Itodos[]>>;
}

export const TodosContext = createContext<ItodosContext | null>( null );
