function ItemCard({ item, onContact }) {
    return (
        <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-2xl hover:-translate-y-2 transition-all duration-300">

            {/* Image */}
            <div className="h-56 bg-slate-100 flex items-center justify-center overflow-hidden">
                <img
                    src={
                        item.image ||
                        "https://via.placeholder.com/400x300?text=No+Image"
                    }
                    alt={item.name}
                    className="w-full h-full object-contain p-2"
                />
            </div>

            {/* Content */}
            <div className="p-5">

                <div className="flex justify-between items-start mb-3">
                    <h3 className="text-2xl font-bold text-slate-800">
                        {item.name}
                    </h3>

                    <span
                        className={`px-3 py-1 text-xs font-semibold rounded-full
                        ${
                            item.status === "Lost"
                                ? "bg-red-100 text-red-700"
                                : "bg-emerald-100 text-emerald-700"
                        }`}
                    >
                        {item.status}
                    </span>
                </div>

                <p className="text-slate-600 mb-2">
                    <span className="font-semibold text-slate-800">
                        Category:
                    </span>{" "}
                    {item.category}
                </p>

                <p className="text-slate-600 mb-2">
                    <span className="font-semibold text-slate-800">
                        Location:
                    </span>{" "}
                    {item.location}
                </p>

                {item.date && (
                    <p className="text-slate-600 mb-4">
                        <span className="font-semibold text-slate-800">
                            Date:
                        </span>{" "}
                        {item.date}
                    </p>
                )}

                {onContact && (
                    <button
                        onClick={() => onContact(item)}
                        className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold hover:bg-emerald-700 hover:scale-105 transition-all duration-300"
                    >
                        Contact Owner
                    </button>
                )}
            </div>
        </div>
    );
}

export default ItemCard;