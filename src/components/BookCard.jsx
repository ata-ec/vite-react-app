import { Eye, Pencil, Trash } from "lucide-react";

export default function BookCard({ book, onEdit, onDelete }) {
  return (
    <div className="border border-gray-200 bg-white p-4 rounded shadow-sm">
      <div className="flex justify-between items-start">
        <div>
            <h2 className="font-semibold text-lg">{book.title}</h2>
            <p className="text-sm text-gray-600 mb-3">by {book.author}</p>
            <p className="text-sm">Genre: {book.genre}</p>
            <p className="text-sm">Year: {book.year}</p>
            <p className="text-sm">Copies: {book.copies}</p>
        </div>
      

        <div className="flex justify-between items-center mt-4">
            <span
              className={`text-xs px-2 py-1 rounded-full font-medium 
                ${ book.copies > 0 ? "bg-black text-white" : "bg-red-500 text-white" }`}
            >
              {book.copies > 0 ? "Available" : "Out of Stock"}
            </span>            
        </div>
      </div>

      <div className="flex justify-end gap-2 mt-4">
        <button onClick="" className="border px-2 py-1 rounded border-gray-200 bg-white hover:bg-gray-100">
          <Eye size={18} />
        </button>
        <button onClick={() => onEdit(book)} className="border px-2 py-1 rounded border-gray-200 bg-white hover:bg-gray-100">
          <Pencil size={18} />
        </button>
        <button onClick={() => onDelete(book.id)} className="border px-2 py-1 rounded border-gray-200 bg-white hover:bg-gray-100">
          <Trash size={18} />
        </button>
      </div>
    </div>
  );
}
