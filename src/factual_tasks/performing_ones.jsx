import './performing.css'
const SecondSection = ({ plans = [plans] }) => {
  return (
    <div className="performing-container">
      <div className="performing-header">
        <h1 className="performing-header-title">Фактическое исполнение</h1>
      </div>

      <div className="plans-container">
        {plans.length === 0 ? (
          <p className="no-plans">Нет проектов.</p>
        ) : (
          plans.map((plan) => (
            <div key={plan.id} className="performing-card">
              <strong className="performing-title">{plan.title}</strong>
              <div className="performing-details">
                <p><strong>Описание:</strong> {plan.description || 'Нет описания'}</p>
                <p><strong>Исполнитель:</strong> {plan.performer || 'Не указан'}</p>
                <p><strong>Дедлайн:</strong> {plan.deadline || 'Не указан'}</p>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default SecondSection;
