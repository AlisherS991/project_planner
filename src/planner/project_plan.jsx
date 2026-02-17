import React from 'react';
import './planner.css';

const ProjectPlan = ({ plans }) => {
  return (
    <div className="project-plan-container">
      <h1 className="plan-header-title">План проектов</h1>
      <div className="plans-container">
        {plans.length === 0 ? (
          <p className="no-plans">No plans yet.</p>
        ) : (
          plans.map((plan) => (
            <div
              key={plan.id}
              className="plan-card"
            >
              <strong className="plan-title">
                {plan.title}
              </strong>
              <div className="plan-details">
                <p><strong>Описание:</strong> {plan.description || "Нет описания"}</p>
                <p><strong>Исполнитель:</strong> {plan.performer || "Нет исполнителя"}</p>
                <p><strong>Ресурсы:</strong> {plan.resources || "Нет ресурсов"}</p>
                <p><strong>Дедлайн:</strong> {plan.deadline || "Не указан"}</p>
                <p><strong>Бюджет:</strong> {plan.budget || "0"}</p>
                <p><strong>Приоритет:</strong> {plan.priority || "Не указан"}</p>
                <p><strong>Доп. информация:</strong> {plan.notes || "Не указано"}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ProjectPlan;