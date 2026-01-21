export default function QuickActions() {
  return (
    <section className="mt-8 bg-white border rounded-lg p-5">
      <h2 className="font-semibold text-lg">Quick Actions</h2>
      <p className="text-gray-500 text-sm mb-4">
        Administrative and library operations
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <button className="p-4 bg-black text-white rounded-lg">
          Borrow Book
        </button>

        <button className="p-4 border rounded-lg">
          Return Book
        </button>

        <button className="p-4 border rounded-lg">
          Add Member
        </button>

        <button className="p-4 border rounded-lg">
          Add Book
        </button>

        <button className="md:col-span-2 p-4 bg-red-100 text-red-600 border border-red-200 rounded-lg">
          Manage Genres
        </button>

        <button className="md:col-span-2 p-4 bg-red-100 text-red-600 border border-red-200 rounded-lg">
          Admin Reports
        </button>
      </div>
    </section>
  );
}
