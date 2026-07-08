import { MdOutlineTaskAlt } from "react-icons/md";
import { MdDeleteForever } from "react-icons/md";

export const TodoList = ({
  data,
  onHandleDelete,
  onHandleComplete,
}) => {
  return (
    <li className="m-3 border w-[400px] rounded-xl flex justify-between items-center p-2">
      <span
        className={
          data.completed
            ? "line-through text-gray-500 "
            : ""
        }
      >
        {data.text}
      </span>

      <span>
        <button
          className="bg-green-500 text-white p-2 rounded-lg mr-2"
          onClick={() => onHandleComplete(data.id)}
        >
          <MdOutlineTaskAlt />
        </button>

        <button
          className="bg-red-500 text-white p-2 rounded-lg"
          onClick={() => onHandleDelete(data.id)}
        >
          <MdDeleteForever />
        </button>
      </span>
    </li>
  );
}