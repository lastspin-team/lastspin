import { Fragment, useEffect, useRef, useState } from "react";
import { DEMO_CODES, PRIZES, PRIZE_STRIP, wordTurns } from "../data";

const SPIN_MS = 4300;

export default function WheelPage({ data, setData }) {
  const [code, setCode] = useState("");
  const [message, setMessage] = useState({ text: "Для демонстрации доступны коды из списка ниже.", type: "" });
  const [spinning, setSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [result, setResult] = useState("Твой бонус уже ждёт!");
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const checkCode = (raw = code) => {
    const value = raw.trim().toUpperCase();
    const fail = (text) => setMessage({ text, type: "error" });

    if (!value) return fail("Сначала введи код покупки.");
    if (data.usedCodes.includes(value)) return fail("Этот код уже использован. Каждый чек даёт только одно вращение.");

    // Секретный демонстрационный код: даёт вращение и не расходуется.
    if (value === "0000") {
      setData((d) => ({ ...d, availableTurns: d.availableTurns + 1 }));
      setCode("");
      return setMessage({ text: "Демонстрационный код принят! Добавлено одно вращение. Код 0000 можно использовать повторно.", type: "success" });
    }

    const purchase = DEMO_CODES[value];
    if (!purchase) return fail("Код не найден. Проверь его или используй один из демо-кодов.");
    if (purchase.amount < 500) return fail("Для участия сумма покупки должна быть не менее 500 ₽.");

    setData((d) => ({ ...d, usedCodes: [...d.usedCodes, value], availableTurns: d.availableTurns + 1 }));
    setCode("");
    setMessage({ text: `Покупка на ${purchase.amount.toLocaleString("ru-RU")} ₽ подтверждена! Доступно одно вращение.`, type: "success" });
  };

  const spin = () => {
    if (spinning || data.availableTurns < 1) return;
    const index = Math.floor(Math.random() * PRIZES.length);
    const segment = 360 / PRIZES.length;
    setSpinning(true);
    setResult("Удачи! Колесо вращается…");
    setRotation((r) => r + 360 * 6 + (360 - (index + 0.5) * segment));

    timer.current = setTimeout(() => {
      const prize = PRIZES[index];
      const record = {
        id: Date.now(), name: prize.name, detail: prize.detail, icon: prize.icon,
        date: new Date().toLocaleString("ru-RU")
      };
      setData((d) => ({
        ...d,
        turns: d.turns + 1,
        spins: [record, ...d.spins],
        availableTurns: d.availableTurns - 1 + (prize.name === "Ещё одно вращение" ? 1 : 0)
      }));
      setResult(`${prize.icon} Поздравляем! Твой приз: ${prize.name}`);
      setSpinning(false);
    }, SPIN_MS);
  };

  const spinText = spinning ? "Колесо вращается..." : data.availableTurns > 0 ? "КРУТИТЬ КОЛЕСО" : "Сначала подтверди покупку";

  return (
    <section className="page">
      <div className="hero">
        <div className="hero-copy">
          <span className="eyebrow">БОНУСНАЯ ПРОГРАММА</span>
          <h1>Покупай пиццу.<br /><em>Выигрывай больше.</em></h1>
          <p>Подтверди покупку и испытай удачу. Каждый чек — шанс получить приятный бонус к следующему заказу.</p>
          <div className="hero-pills"><span>🎁 Реальные призы</span><span>⚡ Один код — одно вращение</span></div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="pizza-emoji">🍕</div>
          <span className="spark s1">✦</span><span className="spark s2">✳</span><span className="spark s3">✦</span>
        </div>
      </div>

      <div className="content-grid">
        <section className="panel code-panel">
          <div className="section-kicker">ШАГ 01</div>
          <h2>Подтверди покупку</h2>
          <p className="muted">Введи код с чека или от кассира, чтобы открыть бонусное колесо.</p>
          <label htmlFor="codeInput">Код покупки</label>
          <div className="code-row">
            <input
              id="codeInput" type="text" placeholder="Например, DODO-2026" autoComplete="off"
              value={code} onChange={(e) => setCode(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && checkCode()}
            />
            <button onClick={() => checkCode()}>Проверить код</button>
          </div>
          <div className={"message " + message.type} aria-live="polite">{message.text}</div>
          <div className="demo-codes">
            <b>Код для демонстрации:</b>
            <button className="code-chip" onClick={() => { setCode("0000"); checkCode("0000"); }}>0000</button>
            <span className="demo-hint">Можно использовать повторно</span>
          </div>
          <div className="demo-codes">
            <b>Дополнительные тестовые коды:</b>
            {Object.keys(DEMO_CODES).map((c) => (
              <button key={c} className="code-chip" onClick={() => { setCode(c); checkCode(c); }}>{c}</button>
            ))}
          </div>
          <div className="purchase-note">В демонстрации код проверяется в браузере. Для настоящих покупок нужна серверная проверка чеков.</div>
        </section>

        <section className="panel wheel-panel">
          <div className="wheel-heading">
            <div><div className="section-kicker">ШАГ 02</div><h2>Колесо подарков</h2></div>
            <span className="turns">{data.availableTurns} {wordTurns(data.availableTurns)}</span>
          </div>
          <div className="wheel-area">
            <div className="pointer" />
            <div className="wheel" style={{ transform: `rotate(${rotation}deg)` }}>
              {PRIZES.map((p, i) => (
                <span className="wheel-label" key={i}>
                  {p.label.map((line, j) => (
                    <Fragment key={j}>{j > 0 && <br />}{line}</Fragment>
                  ))}
                </span>
              ))}
              <div className="wheel-center">🍕<small>LUCKY<br />SPIN</small></div>
            </div>
          </div>
          <button className="spin-button" disabled={data.availableTurns < 1 || spinning} onClick={spin}>{spinText}</button>
          <div className="prize-result">{result}</div>
          <div className="prize-legend"><span>🏷️ Скидки</span><span>🍕 Бесплатная пицца</span><span>🎡 Ещё шанс</span></div>
        </section>
      </div>

      <section className="prize-strip">
        {PRIZE_STRIP.map((p) => (
          <div key={p.n}><span>{p.n}</span><b>{p.title}</b><small>{p.text}</small></div>
        ))}
      </section>
    </section>
  );
}
