export default function HistoryPage({ spins }) {
  return (
    <section className="page">
      <div className="page-title">
        <span className="eyebrow">ТВОЯ АКТИВНОСТЬ</span>
        <h1>История вращений</h1>
        <p>Все полученные бонусы собраны здесь.</p>
      </div>
      <div className="panel">
        <div className="history-list">
          {spins.length === 0 ? (
            <div className="empty-state">Пока нет вращений. Подтверди покупку и попробуй удачу! 🎁</div>
          ) : (
            spins.map((item) => (
              <div className="history-item" key={item.id}>
                <div>
                  <b>{item.icon} {item.name}</b>
                  <small>{item.date} · {item.detail}</small>
                </div>
                <span className="prize-tag">Получен</span>
              </div>
            ))
          )}
        </div>
      </div>
    </section>
  );
}
