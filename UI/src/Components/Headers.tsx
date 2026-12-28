import {
    FiMenu,
    FiBell,
    FiSun,
    FiMoon,
    FiBriefcase,
} from "react-icons/fi";
import { useState } from "react";
import { TfiClose } from "react-icons/tfi";
import SidebarMenu from "./SidebarMenu";
import { useDispatch, useSelector } from "react-redux";
import { UpdateTheme } from "../Store/ThemeSlicer";
import { user } from "./Local";

function Headers() {

    const [handelMenu, sethandelMenu] = useState(false);

    const Theme = useSelector((state: any) => state.counter.value);

    const dispatch = useDispatch();
    const navigation = useSelector((state: any) => state.navigationPages.value);
    return (
        <header
            className={`sticky top-0 z-20 border-b backdrop-blur transition-colors ${Theme
                ? "border-slate-700 bg-slate-900/95"
                : "border-slate-200 bg-white/95"
                }`}
        >

            <div className="flex h-20 items-center justify-between px-4 sm:px-6 lg:px-8">

                {/* Left Side */}
                <div className="flex items-center gap-3">

                    {/* Mobile Menu */}
                    <button
                        className={`rounded-xl p-2.5 transition lg:hidden ${Theme
                            ? "text-slate-300 hover:bg-slate-800"
                            : "text-slate-600 hover:bg-slate-100"
                            }`}
                        onClick={() => sethandelMenu(!handelMenu)}
                    >
                        {
                            handelMenu ?

                                <TfiClose size={22} /> : <FiMenu size={22} />}
                    </button>


                    {/* Page Icon */}
                    <div
                        className={`hidden h-10 w-10 items-center justify-center rounded-xl sm:flex ${Theme
                            ? "bg-white text-slate-900"
                            : "bg-slate-900 text-white"
                            }`}
                    >
                        <FiBriefcase size={19} />
                    </div>

                    {/* Title */}
                    <div className="space-y-2">

                        <h2
                            className={`text-xl font-bold tracking-tight sm:text-2xl ${Theme ? "text-white" : "text-slate-900"
                                }`}
                        >
                            {navigation || "Page"}
                        </h2>

                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm">👋</span>

                            <p className={`text-xs font-medium sm:text-sm ${Theme ? "text-slate-400" : "text-slate-500"
                                }`}>
                                Welcome back,
                                <span className={`ml-1 font-semibold ${Theme ? "text-indigo-400" : "text-indigo-600"
                                    }`}>
                                    {user?.userName || "User"}
                                </span>
                            </p>
                        </div>

                    </div>

                </div>


                {/* Right Side */}
                <div className="flex items-center gap-2 sm:gap-3">


                    {/* Theme Toggle */}
                    <button
                        onClick={() => dispatch(UpdateTheme())}
                        className={`flex h-10 w-10 items-center justify-center rounded-xl border transition ${Theme
                            ? "border-slate-700 bg-slate-800 text-yellow-400 hover:bg-slate-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                        title={Theme ? "Light Mode" : "Dark Mode"}
                    >
                        {Theme ? (
                            <FiSun size={19} />
                        ) : (
                            <FiMoon size={19} />
                        )}
                    </button>


                    {/* Notification */}
                    <button
                        className={`relative flex h-10 w-10 items-center justify-center rounded-xl border transition ${Theme
                            ? "border-slate-700 bg-slate-800 text-slate-300 hover:bg-slate-700"
                            : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                            }`}
                    >

                        <FiBell size={19} />

                        <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />

                    </button>

                </div>
            </div>
            {handelMenu && <SidebarMenu />}

        </header>
    );
}

export default Headers;