import { useState, useEffect } from "react";
import SearchBar from "../components/SearchBar";
import ItemCard from "../components/ItemCard";
import ContactModal from "../components/ContactModal";

function SearchItems() {

    const [items, setItems] = useState([]);
    const [search, setSearch] = useState("");
    const [category, setCategory] = useState("");
    const [status, setStatus] = useState("");
    const [selectedItem, setSelectedItem] = useState(null);

    useEffect(() => {
        const savedItems =
            JSON.parse(localStorage.getItem("items")) || [];

        setItems(savedItems);
    }, []);

    const filteredItems = items.filter((item) => {

        const matchesSearch =
            item.name
                .toLowerCase()
                .includes(search.toLowerCase());

        const matchesCategory =
            category === "" ||
            item.category === category;

        const matchesStatus =
            status === "" ||
            item.status === status;

        return (
            matchesSearch &&
            matchesCategory &&
            matchesStatus
        );
    });

    return (
        <div className="bg-slate-50 min-h-screen">

            <div className="max-w-6xl mx-auto px-6 py-10">

                {/* Filter Card */}
                <div className="bg-white rounded-3xl shadow-lg p-4 mb-8">

                    <h2 className="text-2xl font-bold text-slate-800 mb-4">
                        Filters
                    </h2>

                    <SearchBar
                        search={search}
                        setSearch={setSearch}
                    />

                    <div className="grid md:grid-cols-2 gap-4 mt-4">

                        {/* Category */}
                        <select
                            value={category}
                            onChange={(e) => setCategory(e.target.value)}
                            className="border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                            <option value="">
                                All Categories
                            </option>

                            <option value="Electronics">
                                Electronics
                            </option>

                            <option value="Bottle">
                                Bottle
                            </option>

                            <option value="Documents">
                                Documents
                            </option>

                            <option value="Bag">
                                Bag
                            </option>

                            <option value="Other">
                                Other
                            </option>

                        </select>

                        {/* Status */}
                        <select
                            value={status}
                            onChange={(e) => setStatus(e.target.value)}
                            className="border border-slate-300 p-3 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        >
                            <option value="">
                                All Status
                            </option>

                            <option value="Lost">
                                Lost
                            </option>

                            <option value="Found">
                                Found
                            </option>

                        </select>

                    </div>

                    <button
                        onClick={() => {
                            setSearch("");
                            setCategory("");
                            setStatus("");
                        }}
                        className="mt-5 bg-slate-200 hover:bg-slate-300 px-5 py-3 rounded-xl font-medium transition"
                    >
                        Clear Filters
                    </button>

                </div>

                {/* Results Count */}
                <div className="flex justify-between items-center mb-6">

                    <h2 className="text-2xl font-bold text-slate-800">
                        Results
                    </h2>

                    <span className="bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full font-medium">
                        {filteredItems.length} Item(s)
                    </span>

                </div>

                {/* Item Cards */}
                {filteredItems.length > 0 ? (

                    <div className="grid md:grid-cols-3 gap-6">

                        {filteredItems.map((item) => (
                            <ItemCard
                                key={item.id}
                                item={item}
                                onContact={setSelectedItem}
                            />
                        ))}

                    </div>

                ) : (

                    <div className="bg-white rounded-3xl shadow-md p-12 text-center">

                        <div className="text-6xl mb-4">
                            🔍
                        </div>

                        <h2 className="text-3xl font-bold text-slate-700">
                            No Items Found
                        </h2>

                        <p className="text-slate-500 mt-3">
                            Try changing your search keyword,
                            category, or status filter.
                        </p>

                    </div>

                )}

                {/* Contact Modal */}
                <ContactModal
                    item={selectedItem}
                    onClose={() => setSelectedItem(null)}
                />

            </div>

        </div>
    );
}

export default SearchItems;