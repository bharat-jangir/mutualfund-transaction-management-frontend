import React, { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarFooter,
  SidebarProvider,
} from "@/components/ui/sidebar";

const Dashboard = () => {
  const [isSidebarOpen, setSidebarOpen] = useState(true);

  const linkClasses = ({ isActive }) =>
    `flex items-center gap-3 px-4 py-2 text-[15px] font-medium rounded-lg transition-colors duration-200 text-20 ${
      isActive
        ? "bg-red-600 text-white font-semibold"
        : "text-gray-300 hover:bg-red-700 hover:text-white"
    }`;

  const sidebarSections = [
    {
      value: "client-master",
      label: "CLIENT MASTER",
      icon: "📁",
      links: [
        { to: "add-client", icon: "➕", label: "ADD CLIENT" },
        { to: "manage-client", icon: "📃", label: "MANAGE CLIENTS" },
      ],
    },
    {
      value: "amc-master",
      label: "AMC MASTER",
      icon: "📁",
      links: [
        { to: "add-amc", icon: "➕", label: "ADD AMC" },
        { to: "manage-amc", icon: "📃", label: "MANAGE AMC" }

      ],
    },
    {
      value: "Scheme-master",
      label: "SCHEME MASTER",
      icon: "👤",
      links: [
        { to: "add-scheme", icon: "➕", label: "ADD SCHEME" },
        { to: "manage-scheme", icon: "📃", label: "MANAGE SCHEME" },

      ],
    },
    {
      value: "upload-transactions-excel",
      label: "Upload Excel Data",
      icon: "👤",
      links: [{ to: "upload-excel", icon: "➕", label: "UPLOAD Excel" }],
    },
  ];

  return (
    <div className="flex h-screen w-full">
      <SidebarProvider variant="ghost" className={`${isSidebarOpen ? "w-64" : "w-16"}`}>
        <Sidebar
          variant="ghost"
          className={`bg-red-800 text-white flex flex-col transition-all duration-300 ${
            isSidebarOpen ? "w-64" : "w-16"
          }`}
        >
          {/* Sidebar Header */}
          <SidebarHeader className="bg-gray-900 px-4 py-2 flex justify-between items-center flex-row">
            {isSidebarOpen && (
              <h2 className="text-lg font-semibold text-red">Bharat Janigr</h2>
            )}
            <button
              onClick={() => setSidebarOpen(!isSidebarOpen)}
              className="text-white p-2 hover:bg-[#1f2937]"
            >
              {isSidebarOpen ? "←" : "→"}
            </button>
          </SidebarHeader>

          {/* Sidebar Content */}
          <SidebarContent className="overflow-y-auto bg-gray-900 text-white">
            {sidebarSections.map((section) => (
              <div key={section.value} className="mb-6">
                {/* Section Title */}
                <div className="px-4 py-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  <span className="text-lg">{section.icon}</span>
                  {isSidebarOpen && <span className="ml-2 font-bold text-2">{section.label}</span>
                }
                </div>

                {/* Section Links */}
                <div className="space-y-1">
                  {section.links.map((link) => (
                    <NavLink key={link.to} to={link.to} className={linkClasses}>
                      <span className="text-lg">{link.icon}</span>
                      {isSidebarOpen && (
                        <span className="text-sm font-medium text-white decoration-0">{link.label}</span>
                      )}
                    </NavLink>
                  ))}
                </div>
              </div>
            ))}
          </SidebarContent>

          {/* Sidebar Footer */}
          <SidebarFooter className="p-4 border-t border-gray-700 text-sm bg-gray-900">
            {isSidebarOpen ? "Logged in as Bharat J" : "👤"}
          </SidebarFooter>
        </Sidebar>
      </SidebarProvider>

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-100 transition-all duration-300">
        <Outlet />
        
      </main>
    </div>
  );
};

export default Dashboard;
