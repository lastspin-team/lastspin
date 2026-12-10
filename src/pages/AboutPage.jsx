export default function AboutPage() {
  return (
    <section className="page">
      <div className="page-title">
        <span className="eyebrow">PIZZA BONUS</span>
        <h1>Больше радости<br /><em>с каждой покупкой.</em></h1>
        <p>Мы превращаем обычный чек в возможность получить приятный подарок.</p>
      </div>
      <div className="about-grid">
        <article className="panel about-card"><div className="about-icon">🧾</div><h2>1. Соверши покупку</h2><p>Сделай заказ в участвующей пиццерии и получи уникальный код подтверждения.</p></article>
        <article className="panel about-card"><div className="about-icon">🔐</div><h2>2. Подтверди чек</h2><p>Введи код на сайте. После проверки тебе станет доступно вращение колеса.</p></article>
        <article className="panel about-card"><div className="about-icon">🎉</div><h2>3. Забери бонус</h2><p>Получи скидку или подарок и используй его согласно условиям акции.</p></article>
      </div>
      <div className="panel terms">
        <h2>Правила участия</h2>
        <ul>
          <li>Каждый обычный код покупки можно использовать только один раз.</li>
          <li>Код 0000 предназначен только для демонстрации и может использоваться повторно.</li>
          <li>Сумма и условия покупки определяются организатором акции.</li>
          <li>Выигранный бонус сохраняется в истории браузера в этой демонстрационной версии.</li>
          <li>Срок действия и условия использования приза должны быть указаны при запуске реальной акции.</li>
        </ul>
      </div>
      <div className="location-note">
        <span>📍</span>
        <div><b>Место создания проекта</b><small>Нижний Новгород, ВГУВТ</small></div>
      </div>
    </section>
  );
}
