import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout, reset } from '../../features/auth/authSlice';
import { LogOut, User, PlusCircle } from 'lucide-react';

const Navbar = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useSelector((state) => state.auth);

    const onLogout = () => {
        dispatch(logout());
        dispatch(reset());
        navigate('/');
    };

    return (
        <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md border-b border-gray-100 z-50">
            <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
                <Link to="/" className="text-xl font-bold text-obsidian tracking-tight flex items-center gap-2">
                    <span className="w-8 h-8 bg-gold rounded-lg flex items-center justify-center text-white text-base">N</span>
                    NotesDisplay
                </Link>

                <div className="flex items-center gap-4">
                    {user ? (
                        <>
                            <button
                                onClick={() => navigate('/create')}
                                className="flex items-center gap-2 px-4 py-2 bg-gold text-white rounded-xl font-semibold text-sm hover:bg-gold-dark transition-all shadow-sm active:scale-95"
                            >
                                <PlusCircle size={18} />
                                Create Note
                            </button>
                            <div className="h-8 w-[1px] bg-gray-200 mx-2" />
                            <div className="flex items-center gap-3 text-sm font-medium text-gray-700">
                                <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gold">
                                    <User size={18} />
                                </div>
                                <span className="hidden sm:inline">{user.name}</span>
                            </div>
                            <button
                                onClick={onLogout}
                                className="p-2 text-gray-500 hover:text-red-500 transition-colors"
                                title="Logout"
                            >
                                <LogOut size={20} />
                            </button>
                        </>
                    ) : (
                        <div className="flex items-center gap-4">
                            <Link to="/login" className="text-sm font-semibold text-gray-600 hover:text-obsidian transition-colors">
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="px-4 py-2 bg-obsidian text-white rounded-xl font-semibold text-sm hover:bg-black transition-all shadow-sm active:scale-95"
                            >
                                Get Started
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
