import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import styles from './Dashboard.module.css';

const Dashboard = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [boards, setBoards] = useState([]);
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [newBoardTitle, setNewBoardTitle] = useState('');
    const [newBoardBackground, setNewBoardBackground] = useState('#0079bf');

    const colors = ['#0079bf', '#d29034', '#519839', '#b04632', '#89609e', '#cd5a91', '#4bbf6b', '#00aecc'];

    useEffect(() => {
        fetchBoards();
    }, []);

    const fetchBoards = async () => {
        try {
            const res = await api.get('/api/boards');
            setBoards(res.data);
        } catch (error) {
            console.error('Failed to fetch boards', error);
        }
    };

    const handleCreateBoard = async (e) => {
        e.preventDefault();
        try {
            await api.post('/api/boards', {
                title: newBoardTitle,
                background: newBoardBackground,
            });
            setNewBoardTitle('');
            setNewBoardBackground('#0079bf');
            setShowCreateModal(false);
            fetchBoards();
        } catch (error) {
            console.error('Failed to create board', error);
        }
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const handleBoardClick = (boardId) => {
        navigate(`/board/${boardId}`);
    };

    return (
        <div className={styles.container}>
            <header className={styles.header}>
                <h1>Project Management Tool</h1>
                <div className={styles.userInfo}>
                    <span>Welcome, {user?.username}!</span>
                    <button onClick={handleLogout} className={styles.logoutBtn}>
                        Logout
                    </button>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.boardsHeader}>
                    <h2>Your Boards</h2>
                    <button onClick={() => setShowCreateModal(true)} className={styles.createBtn}>
                        + Create Board
                    </button>
                </div>

                <div className={styles.boardsGrid}>
                    {boards.map((board) => (
                        <Link
                            key={board._id}
                            to={`/board/${board._id}`}
                            className={styles.boardCard}
                            style={{ backgroundColor: board.background, textDecoration: 'none' }}
                        >
                            <h3>{board.title}</h3>
                        </Link>
                    ))}
                </div>
            </main>

            {showCreateModal && (
                <div className={styles.modal} onClick={() => setShowCreateModal(false)}>
                    <div className={styles.modalContent} onClick={(e) => e.stopPropagation()}>
                        <h3>Create Board</h3>
                        <form onSubmit={handleCreateBoard}>
                            <div className={styles.formGroup}>
                                <label>Board Title</label>
                                <input
                                    type="text"
                                    value={newBoardTitle}
                                    onChange={(e) => setNewBoardTitle(e.target.value)}
                                    required
                                    placeholder="Enter board title"
                                />
                            </div>
                            <div className={styles.formGroup}>
                                <label>Background Color</label>
                                <div className={styles.colorPicker}>
                                    {colors.map((color) => (
                                        <div
                                            key={color}
                                            className={`${styles.colorOption} ${newBoardBackground === color ? styles.selected : ''}`}
                                            style={{ backgroundColor: color }}
                                            onClick={() => setNewBoardBackground(color)}
                                        />
                                    ))}
                                </div>
                            </div>
                            <div className={styles.modalActions}>
                                <button type="button" onClick={() => setShowCreateModal(false)} className={styles.cancelBtn}>
                                    Cancel
                                </button>
                                <button type="submit" className={styles.submitBtn}>
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Dashboard;
