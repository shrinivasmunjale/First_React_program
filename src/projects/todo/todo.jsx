import { useState } from "react";
import { TodoForm } from "./toDoForm";
import { TodoList } from "./TodoList";
import { TodoDate } from "./DataTime";
import { getLocalStorageData,setLocalStorageData } from "./localStorage";




export const Todo = () => {
  const [task, setTask] = useState(()=> getLocalStorageData());

  
  const handleFormSubmit = (inputValue) => {
    if (!inputValue) return;
    if (task.includes(inputValue)) return;

    setTask((prevTask) => [
  ...prevTask,
  {
    id: Date.now(),
    text: inputValue,
    completed: false,
  },
    ]);
    
  };

  // Delete Task
  const handleDeleteBtn = (id) => {
  setTask(task.filter((curTask) => curTask.id !== id));
};
  // Clear All
  const handleAllClear = () => {
    setTask([]);
  };


  //complete task

  const handleCompleteTask = (id) => {
  const updatedTask = task.map((curTask) =>
    curTask.id === id
      ? { ...curTask, completed: !curTask.completed }
      : curTask
  );

  setTask(updatedTask);
};
//add  data to localstorage

setLocalStorageData(task);



  return (
    <section>
      <header className="text-center font-bold p-5 text-2xl">
        <h1>Todo List</h1>
      </header>

      <TodoDate />

      <TodoForm onAddTodo={handleFormSubmit} />

      <section className="w-full">
        <ul className="mx-auto w-fit">
          {task.map((curTask) => (
        <TodoList
        key={curTask.id}
        data={curTask}
        onHandleDelete={handleDeleteBtn}
        onHandleComplete={handleCompleteTask}
  />
))}
        </ul>
      </section>

      <section className="flex justify-center">
        <button
          className="bg-red-700 text-white p-2 rounded-xl"
          onClick={handleAllClear}
        >
          Clear All
        </button>
      </section>
    </section>
  );
};