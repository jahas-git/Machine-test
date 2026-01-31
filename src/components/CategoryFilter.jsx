const categories = [
  "",
  "Fiction",
  "Drama",
  "Pets",
  "Psychology",
  "Humor",
];

const CategoryFilter = ({ onSelect }) => {
  return (
    <div>
      <h5 className="mb-3 text-white">Categories </h5>

      {categories.map((cat) => (
        <button
          key={cat}
          onClick={() => onSelect(cat)}
          className="btn btn w-100 mb-2 text-start text-white"
        >
          {cat || "All Books"}
        </button>
      ))}
    </div>
  );
};

export default CategoryFilter;
