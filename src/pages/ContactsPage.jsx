import { DEVELOPERS } from "../data";
import alexey from "../assets/alexey.jpg";
import sergey from "../assets/sergey.jpg";

const PHOTOS = { alexey, sergey };

export default function ContactsPage() {
  return (
    <section className="page">
      <div className="page-title">
        <span className="eyebrow">СВЯЗЬ С АВТОРАМИ</span>
        <h1>Контакты</h1>
        <p>Создатели и разработчики проекта Pizza Bonus.</p>
      </div>
      <div className="contacts-grid">
        {DEVELOPERS.map((dev) => (
          <article className="panel contact-card" key={dev.id}>
            <div className="contact-avatar">
              <img src={PHOTOS[dev.id]} alt={dev.name} />
            </div>
            <span className="section-kicker">{dev.kicker}</span>
            <h2>{dev.name}</h2>
            <p>Создатель и разработчик проекта Pizza Bonus.</p>
            <div className="contact-location">📍 Нижний Новгород · ВГУВТ</div>
            <div className="contact-placeholder">Контактные данные будут добавлены</div>
          </article>
        ))}
      </div>
    </section>
  );
}
