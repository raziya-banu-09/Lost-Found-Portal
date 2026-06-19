import { useState, useEffect } from "react";
import StatsCard from "../components/StatsCard";
import ItemCard from "../components/ItemCard";
import { Link } from "react-router-dom";

function Home() {
    const [items, setItems] = useState([]);

    useEffect(() => {
        const savedItems =
            JSON.parse(localStorage.getItem("items")) || [];

        setItems(savedItems);
    }, []);

    const lostCount =
        items.filter(item => item.status === "Lost").length;

    const foundCount =
        items.filter(item => item.status === "Found").length;

    const totalCount = items.length;

    return (
        <div className="bg-slate-50 min-h-screen">

            {/* Hero */}
            <section className="py-14 px-6">

                <div className="max-w-6xl mx-auto text-center">

                    <div className="inline-block bg-emerald-100 text-emerald-700 px-4 py-2 rounded-full text-sm font-medium">
                        🎒 College Lost & Found System
                    </div>

                    <h1 className="mt-6 text-5xl md:text-6xl font-extrabold text-slate-900">
                        Find What Matters.
                    </h1>

                    <h1 className="text-5xl md:text-6xl font-extrabold text-emerald-600">
                        Return What Doesn't.
                    </h1>

                    <p className="mt-6 text-xl text-slate-500 max-w-3xl mx-auto">
                        Report lost items, post found belongings and help students reconnect
                        with their valuables quickly and efficiently.
                    </p>

                </div>

            </section>

            {/* Stats */}
            <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6 px-6">
                <StatsCard title="Lost Items" count={lostCount} />
                <StatsCard title="Found Items" count={foundCount} />
                <StatsCard title="Total Items" count={totalCount} />
            </div>
            <div className="max-w-6xl mx-auto mt-10 px-6">

                <div className="grid md:grid-cols-3 gap-6">

                    <Link
                        to="/report-lost"
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
                    >
                        <h3 className="text-xl font-bold">
                            😔 Lost Something?
                        </h3>

                        <p className="text-slate-500 mt-2">
                            Report a missing item.
                        </p>
                    </Link>

                    <Link
                        to="/report-found"
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
                    >
                        <h3 className="text-xl font-bold">
                            😊 Found Something?
                        </h3>

                        <p className="text-slate-500 mt-2">
                            Help someone recover it.
                        </p>
                    </Link>

                    <Link
                        to="/search"
                        className="bg-white rounded-2xl p-6 shadow-md hover:shadow-xl transition"
                    >
                        <h3 className="text-xl font-bold">
                            🔎 Search Items
                        </h3>

                        <p className="text-slate-500 mt-2">
                            Browse all reported items.
                        </p>
                    </Link>

                </div>

            </div>

            {/* Recent Items */}
            <section className="max-w-6xl mx-auto px-6 py-12">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-3xl font-bold text-slate-800">
                        Recent Items
                    </h2>

                    <Link
                        to="/search"
                        className="text-emerald-600 hover:text-emerald-700 font-medium"
                    >
                        View All →
                    </Link>
                </div>
                {items.length === 0 ? (
                    <div className="bg-white rounded-2xl shadow-md p-10 text-center">
                        <h3 className="text-2xl font-bold text-slate-700">
                            No Items Reported Yet
                        </h3>

                        <p className="text-slate-500 mt-2">
                            Start by reporting a lost or found item.
                        </p>
                    </div>
                ) : (
                    <div className="grid md:grid-cols-3 gap-6">
                        {[...items]
                            .reverse()
                            .slice(0, 6)
                            .map((item) => (
                                <ItemCard
                                    key={item.id}
                                    item={item}
                                />
                            ))}
                    </div>
                )}
            </section>
        </div>
    );
}

export default Home;