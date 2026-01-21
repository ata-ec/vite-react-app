import { useState } from "react";
import { Calendar, User, BookOpen } from "lucide-react";

export default function BorrowReturn() {
  const [items, setItems] = useState([
    {
      id: 1,
      title: "The Great Gatsby",
      borrower: "John Smith",
      borrowed: "1/1/2024",
      due: "1/15/2024",
      status: "ACTIVE",
      returned: null,
    },
    {
      id: 2,
      title: "To Kill a Mockingbird",
      borrower: "Jane Doe",
      borrowed: "12/20/2023",
      due: "1/3/2024",
      returned: "1/6/2024",
      status: "RETURNED",
    },
    {
      id: 3,
      title: "1984",
      borrower: "Bob Johnson",
      borrowed: "12/15/2023",
      due: "12/29/2023",
      returned: null,
      status: "OVERDUE",
    },
    {
      id: 4,
      title: "Pride and Prejudice",
      borrower: "Alice Brown",
      borrowed: "1/5/2024",
      due: "1/19/2024",
      returned: null,
      status: "ACTIVE",
    },
    {
      id: 5,
      title: "The Catcher in the Rye",
      borrower: "Charlie Wilson",
      borrowed: "1/3/2024",
      due: "1/17/2024",
      returned: null,
      status: "ACTIVE",
    },
  ]);

  const markReturned = (id) => {
    setItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, status: "RETURNED", returned: new Date().toLocaleDateString() } : i
      )
    );
  };

  const statusBadge = (status) => {
    const base = "px-2 py-1 rounded-md text-xs font-semibold";
    switch (status) {
      case "ACTIVE":
        return `${base} bg-gray-900 text-white`;
      case "RETURNED":
        return `${base} bg-green-100 text-green-700`;
      case "OVERDUE":
        return `${base} bg-red-500 text-white`;
      default:
        return base;
    }
  };

  return (
    <div >
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold">Borrow & Return</h1>
          <p className="text-sm text-gray-500">Manage book borrowing and return operations</p>
        </div>
        <div className="flex gap-3">
          <button className="px-3 py-2 bg-gray-900 text-white rounded-md">Borrow Book</button>
          <button className="px-3 py-2 border rounded-md">Return Book</button>
        </div>
      </div>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="border  border-gray-200 bg-white rounded-lg p-4 flex flex-col md:flex-row md:justify-between md:items-center"
          >
            <div>
              <div className="flex items-center gap-2 font-semibold text-lg">
                <BookOpen size={18} />
                {item.title}
              </div>
              <div className="flex items-center gap-1 text-gray-600 mt-1">
                <User size={14} />
                <span className="text-sm">{item.borrower}</span>
              </div>
              <div className="grid sm:grid-cols-2 gap-x-6 mt-2 text-sm text-gray-700">
                <div>
                  <div className="font-medium">Borrowed:</div>
                  <div>{item.borrowed}</div>
                </div>
                <div className="flex items-center gap-1">
                  <Calendar size={14} />
                  <div>
                    <span className="font-medium">Due:</span> {item.due}
                  </div>
                </div>
              </div>

              {item.returned && (
                <div className="text-sm text-gray-700 mt-1">
                  <span className="font-medium">Returned:</span> {item.returned}
                </div>
              )}
            </div>

            <div className="flex flex-col items-end mt-4 md:mt-0 gap-2">
              <span className={statusBadge(item.status)}>{item.status}</span>
              {item.status !== "RETURNED" && (
                <button
                  onClick={() => markReturned(item.id)}
                  className="px-3 py-1 bg-gray-900 text-white rounded-md text-sm"
                >
                  Mark as Returned
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
