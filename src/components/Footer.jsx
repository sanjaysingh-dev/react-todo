function Footer({ todos, activeCount, filter, setFilter, clearCompleted }) {
  if (todos.length === 0) return null;

  const completedCount = todos.length - activeCount;

  const filters = ["all", "active", "completed"];

  return (
    <footer className="w-full max-w-2xl mx-auto flex items-center justify-between bg-white px-5 py-4 text-sm text-gray-500 shadow-md">
      {/* Left: Items left */}
      <span className="whitespace-nowrap">{activeCount} items left</span>

      {/* Center: Filters */}
      <div className="flex items-center gap-3">
        {filters.map((item) => (
          <button
            key={item}
            onClick={() => setFilter(item)}
            className={`capitalize px-2 py-1 rounded border ${
              filter === item
                ? "border-[#b83f45]"
                : "border-transparent hover:border-gray-300"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Right: Clear completed */}
      <button
        onClick={clearCompleted}
        className={`whitespace-nowrap ${
          completedCount > 0 ? "visible hover:underline" : "invisible"
        }`}
      >
        Clear completed
      </button>
    </footer>
  );
}

export default Footer;
