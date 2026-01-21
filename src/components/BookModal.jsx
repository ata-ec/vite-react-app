export default function BookModal({
  open,
  form,
  setForm,
  genres,
  onClose,
  onSubmit,
  isEdit,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
      <form onSubmit={onSubmit} className="bg-white p-6 rounded w-96 space-y-3">
        <h2 className="text-lg font-bold">
          {isEdit ? "Edit Book" : "Add Book"}
        </h2>

        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="w-full border p-2"
        />

        <input
          placeholder="Author"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
          className="w-full border p-2"
        />

        <input
          type="number"
          placeholder="Year"
          value={form.year}
          onChange={(e) => setForm({ ...form, year: e.target.value })}
          className="w-full border p-2"
        />

        <input
          type="number"
          placeholder="Copies"
          value={form.copies}
          onChange={(e) => setForm({ ...form, copies: e.target.value })}
          className="w-full border p-2"
        />

        <select
          value={form.genre_id}
          onChange={(e) => setForm({ ...form, genre_id: e.target.value })}
          className="w-full border p-2"
        >
          <option value="">Select genre</option>
          {genres.map((g) => (
            <option key={g.id} value={g.id}>
              {g.name}
            </option>
          ))}
        </select>

        <div className="flex justify-end gap-2">
          <button type="button" onClick={onClose}>
            Cancel
          </button>
          <button type="submit" className="bg-black text-white px-4 py-1 rounded">
            {isEdit ? "Update" : "Add"}
          </button>
        </div>
      </form>
    </div>
  );
}
