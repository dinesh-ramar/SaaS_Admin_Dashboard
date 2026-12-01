import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import Navbar from './Navbar';

const Layout = () => {
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);

    return (
        <div className="flex bg-app-bg dark:bg-slate-900 min-h-screen font-sans text-textPrimary dark:text-slate-100 transition-colors duration-200">
            <Sidebar
                isOpen={isSidebarOpen}
                onClose={() => setIsSidebarOpen(false)}
            />

            <div className="flex-1 flex min-h-0 min-w-0 flex-col">
                <Navbar onMenuClick={() => setIsSidebarOpen(true)} />

                <main className="min-h-0 flex-1 overflow-y-auto bg-app-bg p-4 transition-colors duration-200 dark:bg-slate-900 sm:p-6 lg:p-8">
                    <div className="mx-auto w-full max-w-screen-2xl">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Layout;
