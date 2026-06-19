function StatsCard({ title, count }) {
    return (
        <div className="bg-white shadow-lg rounded-xl p-6 text-center">
            <h2 className="text-3xl font-bold text-blue-600">{title}</h2>
            <p className="text-gray-600 mt-2">{count}</p>
        </div>
    )
}

export default StatsCard;