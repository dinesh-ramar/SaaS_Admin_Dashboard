import React from 'react';
import PropTypes from 'prop-types';
import { NavLink } from 'react-router-dom';
import { LayoutDashboard, Users, ShoppingCart, LogOut, X, Command } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import clsx from 'clsx';

const Sidebar = ({ isOpen, onClose }) => {
    const { logout } = useAuth();

    const navItems = [
        { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
        { icon: Users, label: 'Users', path: '/users' },
        { icon: ShoppingCart, label: 'Orders', path: '/orders' },
    ];

    const handleLogout = () => {
        logout();
    };

    return (
        <>
            {/* Mobile Overlay */}
            <button
                type="button"
                className={clsx(
                    "fixed inset-0 z-20 bg-gray-900/50 transition-opacity lg:hidden",
                    isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
                )}
                onClick={onClose}
                onKeyDown={(e) => e.key === 'Escape' && onClose()}
                aria-label="Close sidebar overlay"
                tabIndex={isOpen ? 0 : -1}
            />

            {/* Sidebar Component */}
            <aside
                className={clsx(
                    "fixed inset-y-0 left-0 z-30 w-64 bg-card border-r border-border transform transition-transform duration-200 ease-in-out lg:translate-x-0 lg:static lg:inset-0",
                    isOpen ? "translate-x-0" : "-translate-x-full"
                )}
            >
                <div className="flex flex-col h-full">
                    {/* Header */}
                    <div className="flex h-[4.5rem] items-center justify-between border-b border-border px-5">
                        <div className="flex items-center gap-2.5">
                            <span className="flex h-8 w-8 items-center justify-center rounded-md bg-primary text-white shadow-[var(--shadow-low)]"><Command size={17} strokeWidth={2.5} /></span>
                            <span className="font-heading text-lg font-bold tracking-[-0.02em] text-textPrimary">SaaS Admin</span>
                        </div>
                        <button
                            onClick={onClose}
                            className="p-1 rounded-md lg:hidden hover:bg-primary/10 text-textMuted"
                            aria-label="Close sidebar"
                        >
                            <X size={20} />
                        </button>
                    </div>

                    {/* Navigation */}
                    <nav className="flex-1 space-y-1 px-3 py-5">
                        {navItems.map((item) => (
                            <NavLink
                                key={item.path}
                                to={item.path}
                                onClick={() => onClose()} // Close on mobile nav
                                className={({ isActive }) => clsx(
                                    "flex items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-primary/10 text-primary"
                                        : "text-textMuted hover:bg-primary/10 hover:text-textPrimary"
                                )}
                            >
                                <item.icon className="h-[1.1rem] w-[1.1rem]" />
                                {item.label}
                            </NavLink>
                        ))}
                    </nav>

                    {/* Footer / Logout */}
                    <div className="border-t border-border p-3">
                        <button
                            onClick={handleLogout}
                            className="flex w-full items-center gap-3 rounded-md px-3.5 py-2.5 text-sm font-medium text-error transition-colors hover:bg-error/10"
                        >
                            <LogOut className="h-[1.1rem] w-[1.1rem]" />
                            Logout
                        </button>
                    </div>
                </div>
            </aside>
        </>
    );
};

Sidebar.propTypes = {
    isOpen: PropTypes.bool.isRequired,
    onClose: PropTypes.func.isRequired,
};

export default Sidebar;
