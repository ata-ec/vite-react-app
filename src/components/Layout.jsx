import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { House, BookOpen, ArrowLeftRight, Users, UserCog, ChartColumn, Tag, LogOut, User, LogOutIcon } from "lucide-react";
import { useEffect, useRef, useState } from 'react';

export default function Layout({}) {
    const location = useLocation();
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const dropdownRef = useRef(null);

    const logout = () => {
        localStorage.removeItem("token");
        navigate("/login");
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if(dropdownRef.current && !dropdownRef.current.contains(event.target)) {
                setOpen(false);
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    
    const menu = [
        { icon: House, label: "Dashboard", href: "/" },
        { icon: BookOpen, label: "Books", href: "/Book" }, 
        { icon: ArrowLeftRight, label: "Borrow/Return", href: "/BorrowReturn" },
        { icon: Users, label: "Members", href: "/Members" },
        { icon: UserCog, label: "Staff", href: "/Staff" },        
        { icon: ChartColumn, label: "Reports", href: "/Reports" },
        { icon: Tag, label: "Genres", href: "/Genres" },
    ];


    return (
        // This div is the whole container
        

        <div className="flex h-screen bg-gray-50">

            

            {/* This div wrap aside tag to put it on top and extend the whole page height */}
            <div className="fixed inset-y-0 left-0 z-40 w-64 bg-white border-r border-gray-200">

            {/* aside is left side container */ }
                <aside className="flex flex-col h-full"> 

                    <div className="flex items-center justify-center h-16 px-4 border-b border-gray-200">
                        <h1 className="text-xl font-bold text-gray-900">Library Manager</h1>
                    </div>

                    <nav className="flex-1 px-4 py-6 space-y-2">
                        {
                           menu.map((item, idx) => {
                            const isActive = location.pathname === item.href;
                            return (
                                <Link 
                                    key={idx}
                                    to={item.href}
                                    className={`flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors text-gray-600
                                    hover:bg-gray-100 hover:text-gray-900 ${isActive ? "bg-blue-100 text-blue-600 font-medium" : ""}`}
                                >
                                    <item.icon className="h-5 w-5" />
                                        <span className="px-2">{item.label}</span>
                                </Link>    
                            );
                           } ) 
                        }
                    </nav>
                </aside>
            </div>
            
            {/* This is a container for a page header and main container */}
            <div className="flex-1 flex flex-col md:ml-64">
                {/* This is a header  */}
                <header className="bg-white border-b border-gray-200 px-6 py-4">
                    {/* <div class="flex-1"></div> */}
                    <div className="flex items-center justify-between">

                        {/* This is a spacer before the welcome, admin text and the button A */}
                        <div className="flex-1"></div>

                        {/* This is a container for welcome, admin text and button A */}

                        {/* start drop down popup*/}

                        <div className="relative" ref={dropdownRef}>
                            <button 
                            onClick={() => setOpen(!open)}
                            className="flex items-center gap-3 px-3 py-2 rounded hover:bg-gray-100"
                            >
                            <span className="text-sm">Welcome, admin</span>
                            <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center font-bold">
                                A
                            </div>
                            </button>

                            

                            {/* Dropdown */}
                            {open && (
                                <div className="absolute right-0 mt-2 w-48 bg-white border border-gray-200 rounded shadow-md overflow-hidden">
                                    
                                    {/* User info */}
                                    <div className="px-4 py-3 border-b">
                                    <p className="text-sm font-semibold">admin</p>
                                    <p className="text-xs text-gray-500">admin</p>
                                    </div>

                                    {/* Profile */}
                                    <button 
                                    className="w-full text-left px-4 py-2 hover:bg-gray-200 flex items-center gap-2"
                                    >
                                        <User size={18} /> Profile
                                    </button>

                                    {/* Logout */}
                                    <button
                                    onClick={logout}
                                    className="w-full text-left px-4 py-2 hover:bg-gray-200 flex items-center gap-2"
                                    >
                                     <LogOutIcon size={18} /> Log out
                                    </button>
                                </div>
                            )}
                        </div>

                        {/* end */}                        
                    </div>
                </header>

                {/* This is main container */}
                <main className="flex-1 overflow-auto p-6">
                    <div className="space-y-6">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
}