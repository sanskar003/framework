import { useState } from "react";
import { Link } from "react-router-dom";
import HasAccess from "./HasAccess";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="relative flex justify-between h-16 items-center bg-white px-6 border-b border-slate-100">
      {/* Logo */}
      <div>
        <Link to="/" className="text-xl font-bold text-slate-900">
          Assembly Tracker
        </Link>
      </div>

      {/* Desktop Navigation (Hidden on Mobile) */}
      <div className="hidden md:flex gap-3 items-center">
        <HasAccess allowedRoles={["operator", "supervisor", "admin"]}>
          <Link to="/dashboard" className="h-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            Dashboard
          </Link>
        </HasAccess>

        {/* Can be access by supervisor and admin */}
        <HasAccess allowedRoles={["admin"]}>
          <Link to="/upload" className="h-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            Product Upload
          </Link>
        </HasAccess>

        <HasAccess allowedRoles={["admin"]}>
          <Link to="/adminpanel" className="h-fit rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800">
            Admin Dashboard
          </Link>
        </HasAccess>

        <Link to="/profile">
          <img className="w-8 h-8 rounded-full" src="/assets/profile-picture.png" alt="profile image" />
        </Link>
      </div>

      {/* Mobile Burger & Profile Container */}
      <div className="flex items-center gap-4 md:hidden">
        {/* Profile Image (Visible on mobile next to burger) */}
        <Link to="/profile">
          <img className="w-8 h-8 rounded-full" src="/assets/profile-picture.png" alt="profile image" />
        </Link>

        {/* Hamburger Button */}
        <button 
          onClick={() => setIsOpen(!isOpen)} 
          className="text-slate-900 focus:outline-none"
          aria-label="Toggle menu"
        >
            {isOpen ? (
              // X (Close) Icon
              <img className="w-6 h-6 " src="/assets/close.png" alt="X" />
            ) : (
              // Hamburger Icon
              <img className="w-6 h-6" src="/assets/menu.png" alt="menu" />
            )}
        </button>
      </div>

      {/* Mobile Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-16 left-0 w-full bg-white shadow-lg border-b border-slate-200 flex flex-col p-4 gap-3 md:hidden z-50">
          <HasAccess allowedRoles={["operator", "supervisor", "admin"]}>
            <Link 
              to="/dashboard" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
              >
              Dashboard
            </Link>
          </HasAccess>

          {/* Can be access by supervisor and admin */}
          <HasAccess allowedRoles={["admin"]}>
            <Link 
              to="/upload" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Product Upload
            </Link>
          </HasAccess>

          <HasAccess allowedRoles={["admin"]}>
            <Link 
              to="/adminpanel" 
              onClick={() => setIsOpen(false)}
              className="w-full text-center rounded-lg bg-slate-900 px-4 py-2 text-sm font-semibold text-white hover:bg-slate-800"
            >
              Admin Dashboard
            </Link>
          </HasAccess>
        </div>
      )}
    </header>
  );
}
