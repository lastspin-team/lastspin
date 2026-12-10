import { useState } from "react";

export default function ProfilePage({ data, setData, resetData }) {
  const [name, setName] = useState(data.name || "");
  const [message, setMessage] = useState("");

  const save = () => {
    const trimmed = name.trim();
    setData((d) => ({ ...d, name: trimmed }));
    setMessage(trimmed ? "Имя сохранено." : "Имя удалено. Можно участвовать анонимно.");
  };

  const reset = () => {
    if (!window.confirm("Сбросить имя, историю и использованные демо-коды?")) return;
    resetData();
    setName("");
    setMessage("Данные демонстрации сброшены.");
  };

  return (
    <section className="page">
      <div className="page-title">
        <span className="eyebrow">ЛИЧНЫЙ КАБИНЕТ</span>
        <h1>Твой профиль</h1>
        <p>Профиль необязателен — можно участвовать и без регистрации.</p>
      </div>
      <div className="profile-grid">
        <div className="panel">
          <div className="avatar">👤</div>
          <h2>Информация о тебе</h2>
          <label htmlFor="nameInput">Как тебя называть?</label>
          <input
            id="nameInput" type="text" maxLength={30} placeholder="Например, Сергей"
            value={name} onChange={(e) => setName(e.target.value)}
          />
          <button className="primary full" onClick={save}>Сохранить имя</button>
          <div className="message" aria-live="polite">{message}</div>
        </div>
        <div className="panel stats-panel">
          <h2>Твоя статистика</h2>
          <div className="stat"><span>Всего вращений</span><b>{data.turns}</b></div>
          <div className="stat"><span>Выигранные бонусы</span><b>{data.spins.length}</b></div>
          <div className="stat"><span>Доступные вращения</span><b>{data.availableTurns}</b></div>
        </div>
      </div>
      <button className="text-button" onClick={reset}>Сбросить демонстрационные данные</button>
    </section>
  );
}
