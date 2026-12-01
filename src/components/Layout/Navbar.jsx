import React from 'react';
import PropTypes from 'prop-types';
import { Menu, Bell, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import ThemeToggle from '../common/ThemeToggle';

const Navbar = ({ onMenuClick }) => {
    const { user } = useAuth();

    return (
        <header className="sticky top-0 z-10 w-full border-b border-border bg-card/95 backdrop-blur-sm transition-colors duration-200">
            <div className="flex h-[4.5rem] items-center justify-between px-4 lg:px-8">
                {/* Mobile Menu Button */}
                <button
                    onClick={onMenuClick}
                    className="-ml-2 rounded-md p-2 text-textMuted transition-colors hover:bg-primary/10 lg:hidden"
                    aria-label="Open menu"
                >
                    <Menu className="w-6 h-6" />
                </button>

                {/* Spacer / Title if needed */}
                <div className="flex-1 lg:flex-none"></div>

                {/* Right Actions */}
                <div className="flex items-center space-x-2 sm:space-x-4">
                    <ThemeToggle />

                    <button
                        className="p-2 text-textMuted hover:bg-primary/10 rounded-full relative transition-colors"
                        aria-label="Notifications"
                    >
                        <Bell className="w-5 h-5" />
                        <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full" aria-hidden="true"></span>
                    </button>

                    <div className="ml-2 flex items-center border-l border-border pl-4 sm:ml-4">
                        <div className="flex items-center space-x-3">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-medium text-textPrimary">{user?.name}</p>
                                <p className="text-xs text-textMuted capitalize">{user?.role}</p>
                            </div>
                            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary ring-4 ring-primary/5">
                                <User className="w-5 h-5" />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

Navbar.propTypes = {
    onMenuClick: PropTypes.func.isRequired,
};

export default Navbar;
