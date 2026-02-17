import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './project-items.css';

function Item_Input({ onAddPlan }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [performer, setPerformer] = useState("");
  const [resources, setResources] = useState("");
  const [deadline, setDeadline] = useState("");
  const [budget, setBudget] = useState("");
  const [priority, setPriority] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = () => {
    if (title.trim() !== "") {
      const projectData = {
        id: Date.now(),
        title: title,
        description: description,
        performer: performer,
        resources: resources,
        deadline: deadline,
        budget: budget,
        priority: priority,
        notes: notes
      };

      onAddPlan(projectData);
      navigate('/');
    } else {
      alert("Please enter at least a title!");
    }
  };

  return (
    <div className='form-container'>
      <h1 className="form-title">Генерация проекта</h1>

      <div className='form-grid'>
        {/* Left Column */}
        <div className='form-column'>
          <div className="input-group">
            <label className="input-label">Название проекта:</label>
            <input
              className="input-field"
              type="text"
              placeholder="Наименования проекта"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Описание:</label>
            <textarea
              className="input-field"
              placeholder="Описание"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Исполнитель:</label>
            <input
              className="input-field"
              type="text"
              placeholder="Исполнитель"
              value={performer}
              onChange={(e) => setPerformer(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Ресурсы:</label>
            <input
              className="input-field"
              type="text"
              placeholder="Ресурсы"
              value={resources}
              onChange={(e) => setResources(e.target.value)}
            />
          </div>
        </div>

        {/* Right Column */}
        <div className='form-column'>
          <div className="input-group">
            <label className="input-label">Дедлайн:</label>
            <input
              className="input-field"
              type="date"
              value={deadline}
              onChange={(e) => setDeadline(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Бюджет:</label>
            <input
              className="input-field"
              type="text"
              placeholder="Бюджет"
              value={budget}
              onChange={(e) => setBudget(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Приоритетность:</label>
            <input
              className="input-field"
              type="text"
              placeholder="Приоритет"
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label className="input-label">Дополнительная информация:</label>
            <textarea
              className="input-field"
              placeholder="Заметки..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>
      </div>

      <div className="form-actions">
        <button
          className="btn btn-cancel"
          onClick={() => navigate('/')}
        >
          Отмена
        </button>

        <button
          className="btn btn-save"
          onClick={handleSubmit}
        >
          Сохранить проект
        </button>
      </div>
    </div>
  );
}

export default Item_Input;