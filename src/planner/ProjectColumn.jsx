import React from 'react';
import TaskList from './TaskList';
import './planner.css';

const ProjectColumn = ({
    title,
    plans,
    onDrop,
    onDragOver,
    onDragStart,
    onDelete,
    id,
    getTasksForProject,
    onTaskToggle,
    onTaskAdd,
    onTaskDelete
}) => {
    // Determine border color based on column id
    const getBorderColor = () => {
        if (id === 'Active') return '#10b981'; // Green for Фактическое исполнение
        if (id === 'Problematic') return '#ef4444'; // Red for Проблемные проекты
        return 'var(--primary-color)'; // Default blue for План проектов
    };

    // Get status badge info
    const getStatusBadge = () => {
        if (id === 'Planned') return { text: 'Запланировано', color: '#6366f1' };
        if (id === 'Active') return { text: 'В работе', color: '#10b981' };
        if (id === 'Problematic') return { text: 'Проблемный', color: '#ef4444' };
        return { text: 'Неизвестно', color: '#6b7280' };
    };

    const statusBadge = getStatusBadge();

    const handleDelete = (e, plan) => {
        e.stopPropagation(); // Prevent drag from triggering
        if (window.confirm(`Вы уверены, что хотите удалить проект "${plan.title}"?`)) {
            onDelete(plan.id);
        }
    };

    return (
        <div
            className="project-plan-container"
            onDragOver={onDragOver}
            onDrop={(e) => onDrop(e, id)}
            style={{ borderTopColor: getBorderColor() }}
        >
            <h2 className="plan-header-title" style={{ textAlign: 'center' }}>{title}</h2>
            <div className="plans-container">
                {plans.length === 0 ? (
                    <div className="empty-drop-zone" style={{ flex: 1 }}></div>
                ) : (
                    plans.map((plan) => (
                        <div
                            key={plan.id}
                            className="plan-card"
                            draggable
                            onDragStart={(e) => onDragStart(e, plan)}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '8px' }}>
                                <strong className="plan-title">{plan.title}</strong>
                                <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                                    <span
                                        className="status-badge"
                                        style={{
                                            backgroundColor: statusBadge.color,
                                            color: 'white',
                                            padding: '2px 8px',
                                            borderRadius: '12px',
                                            fontSize: '0.75rem',
                                            fontWeight: '600',
                                            whiteSpace: 'nowrap'
                                        }}
                                    >
                                        {statusBadge.text}
                                    </span>
                                    <button
                                        className="delete-btn"
                                        onClick={(e) => handleDelete(e, plan)}
                                        title="Удалить проект"
                                        style={{
                                            background: 'transparent',
                                            border: 'none',
                                            color: 'var(--danger-color)',
                                            cursor: 'pointer',
                                            padding: '4px',
                                            display: 'flex',
                                            alignItems: 'center',
                                            transition: 'all 0.2s'
                                        }}
                                        onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'}
                                        onMouseLeave={(e) => e.target.style.transform = 'scale(1)'}
                                    >
                                        <span className="material-icons" style={{ fontSize: '18px' }}>delete</span>
                                    </button>
                                </div>
                            </div>
                            <div className="plan-details">
                                <p><strong>Описание:</strong> {plan.description || "Нет описания"}</p>
                                <p><strong>Исполнитель:</strong> {plan.performer || "Не указан"}</p>
                                <p><strong>Ресурсы:</strong> {plan.resources || "Не указаны"}</p>
                                <p><strong>Дедлайн:</strong> {plan.deadline || "Не указан"}</p>
                                <p><strong>Бюджет:</strong> {plan.budget || "Не указан"}</p>
                                <p><strong>Приоритет:</strong> {plan.priority || "Не указан"}</p>
                                <p><strong>Дополнительная информация:</strong> {plan.notes || "Не указано"}</p>
                            </div>

                            {/* Task List - Micro Targets */}
                            <TaskList
                                projectId={plan.id}
                                tasks={getTasksForProject(plan.id)}
                                onTaskToggle={onTaskToggle}
                                onTaskAdd={onTaskAdd}
                                onTaskDelete={onTaskDelete}
                            />
                        </div>
                    ))
                )}
            </div>
        </div>
    );
};

export default ProjectColumn;
