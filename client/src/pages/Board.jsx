import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../services/api';
import styles from './Board.module.css';

const Board = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [board, setBoard] = useState(null);
    const [lists, setLists] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showAddList, setShowAddList] = useState(false);
    const [newListTitle, setNewListTitle] = useState('');
    const [showAddCard, setShowAddCard] = useState({});
    const [newCardTitle, setNewCardTitle] = useState({});

    useEffect(() => {
        fetchBoard();
    }, [id]);

    const fetchBoard = async () => {
        try {
            const res = await api.get(`/api/boards/${id}`);
            setBoard(res.data);
            setLists(res.data.lists || []);
            setLoading(false);
        } catch (error) {
            console.error('Failed to fetch board', error);
            navigate('/');
        }
    };

    const handleAddList = async (e) => {
        e.preventDefault();
        try {
            const res = await api.post(`/api/boards/${id}/lists`, {
                title: newListTitle,
            });
            setLists([...lists, { ...res.data, cards: [] }]);
            setNewListTitle('');
            setShowAddList(false);
        } catch (error) {
            console.error('Failed to create list', error);
        }
    };

    const handleAddCard = async (listId) => {
        if (!newCardTitle[listId] || !newCardTitle[listId].trim()) {
            return;
        }
        try {
            const res = await api.post(`/api/lists/${listId}/cards`, {
                title: newCardTitle[listId].trim(),
            });
            setLists(lists.map(list =>
                list._id === listId
                    ? { ...list, cards: [...(list.cards || []), res.data] }
                    : list
            ));
            setNewCardTitle({ ...newCardTitle, [listId]: '' });
            setShowAddCard({ ...showAddCard, [listId]: false });
        } catch (error) {
            console.error('Failed to create card', error);
            alert('Failed to create card. Please try again.');
        }
    };

    const handleDeleteList = async (listId) => {
        if (!window.confirm('Delete this list?')) return;
        try {
            await api.delete(`/api/${listId}`);
            setLists(lists.filter(list => list._id !== listId));
        } catch (error) {
            console.error('Failed to delete list', error);
        }
    };

    const handleDeleteCard = async (listId, cardId) => {
        if (!window.confirm('Delete this card?')) return;
        try {
            await api.delete(`/api/cards/${cardId}`);
            setLists(lists.map(list =>
                list._id === listId
                    ? { ...list, cards: list.cards.filter(card => card._id !== cardId) }
                    : list
            ));
        } catch (error) {
            console.error('Failed to delete card', error);
        }
    };

    if (loading) {
        return <div className={styles.loading}>Loading...</div>;
    }

    return (
        <div className={styles.container} style={{ backgroundColor: board.background }}>
            <header className={styles.header}>
                <div className={styles.headerLeft}>
                    <button onClick={() => navigate('/')} className={styles.backBtn}>
                        ← Back to Boards
                    </button>
                    <h1>{board.title}</h1>
                </div>
            </header>

            <main className={styles.main}>
                <div className={styles.listsContainer}>
                    {lists.map((list) => (
                        <div key={list._id} className={styles.list}>
                            <div className={styles.listHeader}>
                                <h3>{list.title}</h3>
                                <button
                                    onClick={() => handleDeleteList(list._id)}
                                    className={styles.deleteListBtn}
                                >
                                    ×
                                </button>
                            </div>

                            <div className={styles.cards}>
                                {(list.cards || []).map((card) => (
                                    <div key={card._id} className={styles.card}>
                                        <div className={styles.cardContent}>
                                            <span>{card.title}</span>
                                            <button
                                                onClick={() => handleDeleteCard(list._id, card._id)}
                                                className={styles.deleteCardBtn}
                                            >
                                                ×
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {showAddCard[list._id] ? (
                                <div className={styles.addCardForm}>
                                    <textarea
                                        value={newCardTitle[list._id] || ''}
                                        onChange={(e) => setNewCardTitle({ ...newCardTitle, [list._id]: e.target.value })}
                                        placeholder="Enter card title..."
                                        autoFocus
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' && !e.shiftKey) {
                                                e.preventDefault();
                                                handleAddCard(list._id);
                                            }
                                        }}
                                    />
                                    <div className={styles.addCardActions}>
                                        <button onClick={() => handleAddCard(list._id)} className={styles.addCardBtn}>
                                            Add Card
                                        </button>
                                        <button
                                            onClick={() => setShowAddCard({ ...showAddCard, [list._id]: false })}
                                            className={styles.cancelBtn}
                                        >
                                            Cancel
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <button
                                    onClick={() => setShowAddCard({ ...showAddCard, [list._id]: true })}
                                    className={styles.addCardTrigger}
                                >
                                    + Add a card
                                </button>
                            )}
                        </div>
                    ))}

                    {showAddList ? (
                        <div className={styles.addListForm}>
                            <input
                                type="text"
                                value={newListTitle}
                                onChange={(e) => setNewListTitle(e.target.value)}
                                placeholder="Enter list title..."
                                autoFocus
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        handleAddList(e);
                                    }
                                }}
                            />
                            <div className={styles.addListActions}>
                                <button onClick={handleAddList} className={styles.addListBtn}>
                                    Add List
                                </button>
                                <button onClick={() => setShowAddList(false)} className={styles.cancelBtn}>
                                    Cancel
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button onClick={() => setShowAddList(true)} className={styles.addListTrigger}>
                            + Add a list
                        </button>
                    )}
                </div>
            </main>
        </div>
    );
};

export default Board;
