import React, { useState } from 'react';

const TaskList = ({ projectId, tasks, onTaskToggle, onTaskAdd, onTaskDelete }) => {
    const [newTaskTitle, setNewTaskTitle] = useState('');
    const [showAddTask, setShowAddTask] = useState(false);

    const completedCount = tasks.filter(t => t.status === 'Completed').length;
    const totalCount = tasks.length;
    const progressPercent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

    const handleAddTask = () => {
        if (newTaskTitle.trim()) {
            onTaskAdd(projectId, newTaskTitle.trim());
            setNewTaskTitle('');
            setShowAddTask(false);
        }
    };

    return (
        <div className="task-list" style={{ marginTop: '12px' }}>
            {/* Progress bar */}
            {totalCount > 0 && (
                <div style={{ marginBottom: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '4px' }}>
                        <span style={{ color: 'var(--text-secondary)', fontWeight: '600' }}>Прогресс</span>
                        <span style={{ color: 'var(--text-primary)', fontWeight: '600' }}>{completedCount}/{totalCount} ({progressPercent}%)</span>
                    </div>
                    <div style={{
                        width: '100%',
                        height: '8px',
                        backgroundColor: 'var(--border-color)',
                        borderRadius: '4px',
                        overflow: 'hidden'
                    }}>
                        <div style={{
                            width: `${progressPercent}%`,
                            height: '100%',
                            backgroundColor: progressPercent === 100 ? '#10b981' : '#6366f1',
                            transition: 'width 0.3s ease'
                        }}></div>
                    </div>
                </div>
            )}

            {/* Task items */}
            {tasks.length > 0 && (
                <div style={{ marginBottom: '8px', maxHeight: '150px', overflowY: 'auto' }}>
                    {tasks.map(task => (
                        <div key={task.id} style={{
                            display: 'flex',
                            alignItems: 'center',
                            gap: '8px',
                            padding: '4px 0',
                            borderBottom: '1px solid var(--border-color)'
                        }}>
                            <input
                                type="checkbox"
                                checked={task.status === 'Completed'}
                                onChange={() => onTaskToggle(task.id, task.status === 'Completed' ? 'Pending' : 'Completed')}
                                style={{ cursor: 'pointer', width: '16px', height: '16px' }}
                            />
                            <span style={{
                                flex: 1,
                                fontSize: '0.85rem',
                                color: task.status === 'Completed' ? 'var(--text-tertiary)' : 'var(--text-primary)',
                                textDecoration: task.status === 'Completed' ? 'line-through' : 'none'
                            }}>
                                {task.title}
                            </span>
                            <button
                                onClick={() => onTaskDelete(task.id)}
                                style={{
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'var(--danger-color)',
                                    cursor: 'pointer',
                                    padding: '2px',
                                    fontSize: '0.75rem'
                                }}
                                title="Удалить задачу"
                            >
                                ✕
                            </button>
                        </div>
                    ))}
                </div>
            )}

            {/* Add task section */}
            {showAddTask ? (
                <div style={{ display: 'flex', gap: '4px', marginTop: '8px' }}>
                    <input
                        type="text"
                        value={newTaskTitle}
                        onChange={(e) => setNewTaskTitle(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleAddTask()}
                        placeholder="Название задачи..."
                        autoFocus
                        style={{
                            flex: 1,
                            padding: '6px 8px',
                            fontSize: '0.85rem',
                            border: '1px solid var(--border-color)',
                            borderRadius: '4px',
                            outline: 'none'
                        }}
                    />
                    <button
                        onClick={handleAddTask}
                        style={{
                            padding: '6px 12px',
                            fontSize: '0.85rem',
                            backgroundColor: 'var(--primary-color)',
                            color: 'white',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        ✓
                    </button>
                    <button
                        onClick={() => {
                            setShowAddTask(false);
                            setNewTaskTitle('');
                        }}
                        style={{
                            padding: '6px 12px',
                            fontSize: '0.85rem',
                            backgroundColor: 'var(--border-color)',
                            color: 'var(--text-primary)',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        ✕
                    </button>
                </div>
            ) : (
                <button
                    onClick={() => setShowAddTask(true)}
                    style={{
                        width: '100%',
                        padding: '6px',
                        fontSize: '0.85rem',
                        color: 'var(--primary-color)',
                        backgroundColor: 'transparent',
                        border: '1px dashed var(--border-color)',
                        borderRadius: '4px',
                        cursor: 'pointer',
                        marginTop: '8px'
                    }}
                >
                    + Добавить задачу
                </button>
            )}
        </div>
    );
};

export default TaskList;
