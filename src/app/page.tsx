import Image from "next/image";
import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import Dashboard from "./components/Dashboard";

export default function Home() {
  return (
    <div className="flex h-screen bg-zinc-50 font-sans dark:bg-black">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        {/* Optional header */}
        <Header />

        {/* Page content */}
        <Dashboard />
      </div>
    </div>
  );
}
