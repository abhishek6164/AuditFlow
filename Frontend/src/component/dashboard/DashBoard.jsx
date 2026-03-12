import React, { useState } from "react";
import Sidebar from "../navbar/Sidebar";
import Header from "../navbar/Header";
import { Outlet } from "react-router-dom";

const DashBoard = () => {

    const [collapsed, setCollapsed] = useState(false);

    return (

        <div className="flex min-h-screen bg-gradient-to-br from-[#eef2f3] to-[#d9e4ec]">

            <Sidebar collapsed={collapsed} setCollapsed={setCollapsed} />

            <div
                className={`flex flex-col flex-1 transition-all duration-300
${collapsed ? "ml-20" : "ml-64"}`}
            >

                <Header />

                <div className="flex-1 p-8">

                    <div className="bg-white/90 backdrop-blur-lg border border-gray-200
rounded-2xl shadow-xl p-8 min-h-[82vh] hover:shadow-2xl transition">

                        <Outlet />

                    </div>

                </div>

            </div>

        </div>

    );

};

export default DashBoard;