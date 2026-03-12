import React from "react";
import { Bell, Mail, Search } from "lucide-react";

const Header = () => {

    return (

        <div className="sticky top-0 z-20 backdrop-blur-lg bg-gradient-to-r from-white/90 via-white/95 to-white/90 border-b border-teal-100/50 px-8 py-4 flex justify-between items-center shadow-lg shadow-teal-500/10 transition-all duration-300">

            {/* Search */}

            <div className="relative group animate-in fade-in slide-in-from-left-2 duration-500">

                <Search
                    size={18}
                    className="absolute left-3 top-3 text-gray-400 group-focus-within:text-teal-500 transition-all duration-300 group-focus-within:scale-110 group-focus-within:rotate-12"
                />

                <input
                    type="text"
                    placeholder="Search audits, banks, branches..."
                    className="pl-10 pr-4 py-2 w-80 border border-gray-200 rounded-xl outline-none
focus:ring-2 focus:ring-teal-500 focus:shadow-lg focus:shadow-teal-500/20 focus:border-teal-500
hover:border-teal-300 hover:shadow-md transition-all duration-300 hover:scale-[1.02]"
                />

            </div>

            {/* Right */}

            <div className="flex items-center gap-6 animate-in fade-in slide-in-from-right-2 duration-500">

                {/* Notification */}

                <div className="relative cursor-pointer hover:scale-125 transition-all duration-300 group">

                    <Bell size={20} className="text-gray-600 group-hover:text-teal-500 transition-colors duration-300" />

                    <span className="absolute -top-2 -right-2 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center shadow-lg animate-pulse">
                        3
                    </span>

                </div>

                {/* Mail */}

                <Mail size={20} className="cursor-pointer hover:scale-125 hover:text-teal-500 transition-all duration-300 text-gray-600" />

                {/* Language */}

                <select className="border border-gray-200 rounded-xl px-3 py-1 text-sm hover:border-teal-500 hover:shadow-md hover:shadow-teal-500/20 transition-all duration-300 hover:scale-105 bg-white/80 backdrop-blur-sm">
                    <option>English</option>
                    <option>Hindi</option>
                </select>

                {/* Profile */}

                <div className="flex items-center gap-3 cursor-pointer hover:bg-gradient-to-r hover:from-teal-50 hover:to-cyan-50 px-3 py-2 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-teal-500/20 group">

                    <div className="w-9 h-9 rounded-full bg-gradient-to-r from-teal-500 to-cyan-500 text-white flex items-center justify-center font-semibold shadow-lg group-hover:shadow-teal-500/50 group-hover:scale-110 transition-all duration-300">
                        AP
                    </div>

                    <div className="leading-tight">
                        <p className="font-semibold text-sm text-gray-800 group-hover:text-teal-700 transition-colors duration-300">
                            Abhishek Pipriye
                        </p>
                        <span className="text-xs text-gray-500 group-hover:text-teal-600 transition-colors duration-300">
                            Field Auditor
                        </span>
                    </div>

                </div>

            </div>

        </div>

    );

};

export default Header;