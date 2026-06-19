import { NavLink } from "react-router-dom";

function Navbar() {
    return (
        <nav className="bg-white shadow-md sticky top-0 z-50">
            <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

                {/* Logo */}
                <div className="flex items-center gap-3">
                    <div className="bg-blue-50 text-white p-2 rounded-xl shadow-md">
                        🔍
                    </div>

                    <div>
                        <h1 className="text-3xl font-extrabold text-blue-800">
                            Lost & Found
                        </h1>

                        <p className="text-xs text-slate-500">
                            College Portal
                        </p>
                    </div>
                </div>

                {/* Links */}
                <div className="flex items-center gap-8 font-medium">

                    <NavLink
                        to="/"
                        className={({ isActive }) =>
                            isActive
                                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                                : "text-slate-700 hover:text-emerald-600 transition"
                        }
                    >
                        Home
                    </NavLink>

                    <NavLink
                        to="/report-lost"
                        className={({ isActive }) =>
                            isActive
                                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                                : "text-slate-700 hover:text-emerald-600 transition"
                        }
                    >
                        Report Lost
                    </NavLink>

                    <NavLink
                        to="/report-found"
                        className={({ isActive }) =>
                            isActive
                                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                                : "text-slate-700 hover:text-emerald-600 transition"
                        }
                    >
                        Report Found
                    </NavLink>

                    <NavLink
                        to="/search"
                        className={({ isActive }) =>
                            isActive
                                ? "text-emerald-600 border-b-2 border-emerald-600 pb-1"
                                : "text-slate-700 hover:text-emerald-600 transition"
                        }
                    >
                        Search
                    </NavLink>

                </div>
            </div>
        </nav>
    );
}

export default Navbar;