import React from "react";
import { NavLink } from "react-router-dom";
import {
    LayoutDashboard,
    ClipboardList,
    Calendar,
    FileText,
    User,
    HelpCircle,
    CircleChevronLeft,
    CircleChevronRight
} from "lucide-react";

const Sidebar = ({ collapsed, setCollapsed }) => {

    const menu = [
        { name: "Overview", path: "/dashboard", icon: LayoutDashboard },
        { name: "My Audits", path: "/dashboard/audits", icon: ClipboardList },
        { name: "Calendar", path: "/dashboard/calendar", icon: Calendar },
        { name: "Reports", path: "/dashboard/reports", icon: FileText },
        { name: "Profile", path: "/dashboard/profile", icon: User },
        { name: "Help / Guidelines", path: "/dashboard/help", icon: HelpCircle },
    ];

    return (

        <div
            className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-[#1a4d45] via-[#163630] to-[#0a1514]
text-white flex flex-col justify-between shadow-2xl
transition-all duration-300 ease-in-out backdrop-blur-sm z-50
${collapsed ? "w-20" : "w-64"}`}
            style={{
                boxShadow: "2px 0 20px rgba(0, 0, 0, 0.5)"
            }}
        >

            <div className="p-4">

                {/* Logo */}

                <div className={`flex items-center mb-10 ${collapsed ? "justify-center" : ""} transition-all duration-500`}>

                    <div className="bg-gradient-to-br from-teal-400 to-teal-600 p-2 rounded-lg shadow-lg hover:shadow-teal-500/50 hover:shadow-2xl transition-all duration-300 transform hover:scale-110 cursor-pointer">
                        🛡
                    </div>

                    <h1
                        className={`ml-3 text-2xl font-bold bg-gradient-to-r from-teal-300 to-cyan-300 bg-clip-text text-transparent transition-all duration-200
${collapsed ? "opacity-0 w-0 overflow-hidden" : "opacity-100"}`}
                    >
                        AuditFlow
                    </h1>

                </div>

                {/* Menu */}

                <ul className="space-y-2">

                    {menu.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <li key={index} className="group relative animate-in fade-in slide-in-from-left-2 duration-500" style={{ animationDelay: `${index * 50}ms` }}>

                                <NavLink
                                    to={item.path}
                                    end
                                    className={({ isActive }) =>
                                        `flex items-center rounded-xl transition-all duration-300 ease-out
${collapsed ? "justify-center py-3" : "px-4 py-3"}
${isActive
                                            ? "bg-gradient-to-r from-teal-500 to-cyan-500 text-white shadow-lg shadow-teal-500/50 scale-[1.05]"
                                            : "hover:bg-gradient-to-r hover:from-white/10 hover:to-white/5 hover:scale-[1.05] hover:shadow-lg hover:shadow-teal-500/20"}`
                                    }
                                >

                                    <Icon size={20} className="flex-shrink-0 transition-all duration-200  group-hover:scale-125" />

                                    <span
                                        className={`ml-4 text-sm font-medium transition-all duration-300
${collapsed
                                                ? "opacity-0 w-0 overflow-hidden"
                                                : "opacity-100 w-auto"}`}
                                    >
                                        {item.name}
                                    </span>

                                </NavLink>

                                {/* Tooltip */}

                                {collapsed && (
                                    <span
                                        className="absolute left-16 top-1/2 -translate-y-1/2 
bg-gradient-to-r from-teal-600 to-teal-800 text-xs px-3 py-2 rounded-lg opacity-0 pointer-events-none
group-hover:opacity-100 transition-all duration-200 whitespace-nowrap font-semibold shadow-lg"
                                    >
                                        {item.name}
                                    </span>
                                )}

                            </li>

                        );

                    })}

                </ul>

            </div>

            {/* Collapse Button */}

            <button
                onClick={() => setCollapsed(!collapsed)}
                className="p-5 flex justify-center opacity-70 hover:opacity-100 hover:scale-125 hover:bg-white/10 rounded-lg transition-all duration-300 ease-out transform"
            >
                {collapsed ? <CircleChevronRight size={28} className="transition-transform duration-300" /> : <CircleChevronLeft size={28} className="transition-transform duration-300" />}
            </button>

        </div>

    );

};

export default Sidebar;