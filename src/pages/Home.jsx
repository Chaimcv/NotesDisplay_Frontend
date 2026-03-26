import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { getNotes, reset } from '../features/notes/notesSlice';
import Navbar from '../components/common/Navbar';
import { motion } from 'framer-motion';
import { Calendar, User as UserIcon, Trash2, Edit } from 'lucide-react';
import { deleteNote } from '../features/notes/notesSlice';
import { useNavigate } from 'react-router-dom';

const Home = () => {
    const dispatch = useDispatch();
    const { notes, isLoading, isError, message } = useSelector((state) => state.notes);
    const { user } = useSelector((state) => state.auth);
    const navigate = useNavigate();
    useEffect(() => {
        dispatch(getNotes());

        return () => {
            dispatch(reset());
        };
    }, [dispatch]);

    const onDelete = (id) => {
        if (window.confirm('Are you sure you want to delete this note?')) {
            dispatch(deleteNote(id));
        }
    };

    return (
        <div className="bg-white min-h-screen pt-20">
            <Navbar />

            <main className="max-w-6xl mx-auto px-4 py-8">
                <header className="mb-12">
                    <h1 className="text-4xl font-bold text-obsidian tracking-tight mb-4">Latest Notes</h1>
                    <p className="text-gray-500">Discover thoughts and ideas from the community.</p>
                </header>

                {isLoading ? (
                    <div className="flex justify-center py-20">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gold"></div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {notes.length > 0 ? (
                            notes.map((note, index) => (
                                <motion.div
                                    key={note._id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: index * 0.1 }}
                                    className="p-6 rounded-2xl bg-white border border-gray-100 shadow-sm hover:shadow-md transition-all group relative"
                                >
                                    <div className="flex justify-between items-start mb-4">
                                        <div className="flex items-center gap-2 text-xs font-semibold text-gold uppercase tracking-wider">
                                            <Calendar size={14} />
                                            {new Date(note.createdAt).toLocaleDateString()}
                                        </div>

                                        {user && user._id === (note.author._id || note.author) && (
                                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => navigate(`/edit/${note._id}`)}
                                                    className="p-1.5 text-gray-400 hover:text-gold transition-colors"
                                                >
                                                    <Edit size={16} />
                                                </button>
                                                <button
                                                    onClick={() => onDelete(note._id)}
                                                    className="p-1.5 text-gray-400 hover:text-red-500 transition-colors"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </div>
                                        )}
                                    </div>

                                    <h3 className="text-xl font-bold text-obsidian mb-3 group-hover:text-gold transition-colors">
                                        {note.title}
                                    </h3>
                                    <p className="text-gray-600 line-clamp-3 leading-relaxed mb-6">
                                        {note.content}
                                    </p>

                                    <div className="flex items-center justify-between pt-4 border-t border-gray-50">
                                        <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                                            <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-gold">
                                                <UserIcon size={14} />
                                            </div>
                                            {note.author.name || 'Anonymous'}
                                        </div>
                                    </div>
                                </motion.div>
                            ))
                        ) : (
                            <div className="col-span-full text-center py-20 bg-gray-50 rounded-3xl">
                                <p className="text-gray-500 font-medium">No notes available yet. Be the first to post!</p>
                            </div>
                        )}
                    </div>
                )}
            </main>
        </div>
    );
};

export default Home;
