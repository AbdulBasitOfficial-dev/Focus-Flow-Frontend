import { useState } from "react";
import PropTypes from "prop-types";
import Sidebar from "./Sidebar";
import TopBar from "./TopBar";

export default function MainLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div
      className="h-screen overflow-hidden flex font-sans transition-colors duration-200"
      style={{ backgroundColor: "var(--color-bg-primary)" }}
    >
      {/* Sidebar - Fixed on desktop */}
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />

      {/* Main Content Area - Takes remaining space and scrolls */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden lg:ml-64">
        {/* TopBar - Sticky at top */}
        <TopBar onMenuClick={() => setIsSidebarOpen(true)} />

        {/* Scrollable Content Area */}
        <main
          className="flex-1 p-4 lg:p-8 overflow-y-auto overflow-x-hidden"
          style={{ scrollBehavior: "smooth" }}
        >
          <div className="max-w-7xl mx-auto w-full">{children}</div>
        </main>
      </div>
    </div>
  );
}

MainLayout.propTypes = {
  children: PropTypes.node,
};
