import React, { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useParams } from 'react-router-dom';
import { updateNote, getNotes } from '../features/notes/notesSlice';
import Navbar from '../components/common/Navbar';
import { motion } from 'framer-motion';
import { PenTool, CheckCircle } from 'lucide-react';

const EditNote = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const { notes, isLoading } = useSelector((state) => state.notes);
    const { user } = useSelector((state) => state.auth);

    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    useEffect(() => {
        const note = notes.find((n) => n._id === id);
        if (note) {
            setTitle(note.title);
            setContent(note.content);
            
            // Check ownership
            if (user && note.author && (note.author._id || note.author) !== user._id) {
                navigate('/');
            }
        } else {
            // If notes aren't loaded or note not found in state, refetch or redirect
            dispatch(getNotes());
        }
    }, [id, notes, user, navigate, dispatch]);

    const onSubmit = (e) => {
        e.preventDefault();
        dispatch(updateNote({ id, noteData: { title, content } })).then((result) => {
            if (result.meta.requestStatus === 'fulfilled') {
                navigate('/');
            }
        });
    };

    return (
        <div className="bg-white min-h-screen pt-20">
            <Navbar />
            <main className="max-w-3xl mx-auto px-4 py-12">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white p-8 rounded-3xl border border-gray-100 shadow-sm"
                >
                    <div className="flex items-center gap-3 mb-8">
                        <div className="p-3 bg-gold/10 rounded-2xl text-gold">
                            <PenTool size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl font-bold text-obsidian">Edit Note</h1>
                            <p className="text-sm text-gray-500">Update your thoughts</p>
                        </div>
                    </div>

                    <form onSubmit={onSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Title</label>
                            <input
                                type="text"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all"
                                placeholder="Give your note a title..."
                                required
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-semibold text-gray-700 mb-2">Content</label>
                            <textarea
                                rows="8"
                                value={content}
                                onChange={(e) => setContent(e.target.value)}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-gold focus:border-transparent transition-all resize-none"
                                placeholder="What's on your mind?"
                                required
                            ></textarea>
                        </div>

                        <div className="flex justify-end gap-3 pt-4">
                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="px-6 py-3 rounded-xl font-semibold text-gray-500 hover:bg-gray-50 transition-colors"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="flex items-center gap-2 px-8 py-3 bg-gold text-white rounded-xl font-semibold hover:bg-gold-dark transition-all shadow-md active:scale-95 disabled:opacity-70"
                            >
                                <CheckCircle size={20} />
                                {isLoading ? 'Updating...' : 'Update Note'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </main>
        </div>
    );
};

export default EditNote;
