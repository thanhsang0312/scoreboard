"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Clock3,
  Flag,
  History,
  Maximize,
  Minus,
  Pause,
  Play,
  Plus,
  RotateCcw,
  Settings2,
  Trophy,
  Undo2,
  X,
  Zap,
} from "lucide-react";
import {
  addPoints,
  average,
  createMatch,
  endTurn,
  highRun,
  score,
  type Match,
} from "@/lib/match";

export default function Home() {
  const [match, setMatch] = useState(() => createMatch());
  const [history, setHistory] = useState<Match[]>([]);
  const [duration, setDuration] = useState(40);
  const [remaining, setRemaining] = useState(40);
  const [running, setRunning] = useState(false);
  const [settings, setSettings] = useState(false);
  const [tab, setTab] = useState<"innings" | "stats">("innings");
  const [names, setNames] = useState(["Cơ thủ 01", "Cơ thủ 02"]);
  const [target, setTarget] = useState(40);
  const [professional, setProfessional] = useState(true);
  const [confirmReset, setConfirmReset] = useState(false);
  const deadline = useRef(0);
  const current = match.players[match.active];
  const started = match.players.some((p) => p.run > 0 || p.runs.length > 0);
  const inning = match.finished
    ? Math.max(...match.players.map((p) => p.runs.length))
    : Math.min(...match.players.map((p) => p.runs.length)) + 1;
  const expired = remaining === 0;

  useEffect(() => {
    if (!running) return;
    const tick = () => {
      const left = Math.max(
        0,
        Math.ceil((deadline.current - Date.now()) / 1000),
      );
      setRemaining(left);
      if (left === 0) setRunning(false);
    };
    const id = window.setInterval(tick, 100);
    return () => window.clearInterval(id);
  }, [running]);

  function resetClock(start = running) {
    deadline.current = Date.now() + duration * 1000;
    setRemaining(duration);
    setRunning(start && !match.finished);
  }
  function toggleClock() {
    if (match.finished) return;
    if (running) {
      setRemaining(
        Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000)),
      );
      setRunning(false);
    } else {
      deadline.current = Date.now() + (remaining || duration) * 1000;
      if (!remaining) setRemaining(duration);
      setRunning(true);
    }
  }
  function commit(next: Match) {
    setHistory((prev) => [...prev, match]);
    setMatch(next);
  }
  function point(amount: number) {
    if (
      match.finished ||
      (amount < 0 && current.run === 0) ||
      (amount > 0 && score(current) >= match.target)
    )
      return;
    commit(addPoints(match, amount));
    if (amount > 0) resetClock(running);
  }
  function nextTurn() {
    const next = endTurn(match);
    commit(next);
    resetClock(!next.finished && running);
    if (next.finished) setRunning(false);
  }
  function undo() {
    const previous = history.at(-1);
    if (!previous) return;
    setMatch(previous);
    setHistory((h) => h.slice(0, -1));
    resetClock(false);
  }
  function newMatch() {
    setMatch(
      createMatch(
        names.map((n, i) => n.trim() || `Cơ thủ 0${i + 1}`),
        target,
        professional,
      ),
    );
    setHistory([]);
    resetClock(false);
    setSettings(false);
    setConfirmReset(false);
  }
  async function fullscreen() {
    if (document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen().catch(() => {});
  }
  const rows = Math.max(
    1,
    ...match.players.map((p) => p.runs.length),
    match.finished ? 0 : current.runs.length + 1,
  );
  const bestScore = Math.max(...match.players.map(score));

  return (
    <main className="app-shell">
      <header className="topbar">
        <Link href="/" className="brand" aria-label="Carom Club trang chủ">
          <span className="brand-mark">
            <i />
            <i />
            <i />
          </span>
          <span>
            carom<span className="brand-light">club</span>
            <small>THE SCOREBOARD</small>
          </span>
        </Link>
        <div className="header-context">
          <span className="tiny-dot" /> CAROM 3 BĂNG{" "}
          <span className="header-divider">/</span> BẢNG ĐIỂM TRỰC TIẾP
        </div>
        <div className="header-actions">
          <button
            className="icon-button fullscreen"
            onClick={fullscreen}
            aria-label="Toàn màn hình"
          >
            <Maximize size={18} />
          </button>
          <button
            className="settings-button"
            onClick={() => {
              setNames(match.players.map((p) => p.name));
              setTarget(match.target);
              setProfessional(match.professional);
              setConfirmReset(false);
              setSettings(true);
            }}
          >
            <Settings2 size={16} />
            <span>Thiết lập trận</span>
          </button>
        </div>
      </header>

      <section className="match-heading">
        <div>
          <div className="eyebrow">MỖI ĐƯỜNG CƠ. MỘT DẤU ẤN.</div>
          <h1>
            Bàn đấu của bạn<span>.</span>
          </h1>
          <p>Tập trung vào đường bi. Để chúng tôi giữ nhịp trận đấu.</p>
        </div>
        <div className="mode-badge">
          <Trophy size={16} />
          {match.professional ? "CHẾ ĐỘ CHUYÊN NGHIỆP" : "CHẾ ĐỘ TẬP LUYỆN"}
        </div>
      </section>

      <div className="match-strip">
        <div>
          <span className={`live-dot ${running ? "pulsing" : ""}`} />
          <strong>
            {match.finished
              ? "ĐÃ KẾT THÚC"
              : match.equalizing
                ? "LƯỢT CƠ ĐỀU"
                : running
                  ? "ĐANG THI ĐẤU"
                  : started
                    ? "TẠM DỪNG ĐỒNG HỒ"
                    : "SẴN SÀNG THI ĐẤU"}
          </strong>
        </div>
        <div>
          <span>Carom 3 băng</span>
          <span className="strip-divider" />
          <Flag size={14} />
          <span>
            Chạm <b>{match.target}</b> điểm
          </span>
          <span className="strip-divider" />
          <span>
            Lượt cơ <b>{String(inning).padStart(2, "0")}</b>
          </span>
        </div>
      </div>

      <section className="arena">
        <div className={`scoreboard players-${match.players.length}`}>
          {match.players.map((p, i) => (
            <article
              key={i}
              className={`player-card player-${i} ${match.active === i && !match.finished ? "active" : ""}`}
            >
              <div className="player-top">
                <span className={`ball ball-${i}`} />
                <span className="player-number">CƠ THỦ 0{i + 1}</span>
                <span className="turn-tag">
                  {match.finished ? (
                    score(p) === bestScore ? (
                      match.players.filter(
                        (player) => score(player) === bestScore,
                      ).length > 1 ? (
                        "HÒA"
                      ) : (
                        "CHIẾN THẮNG"
                      )
                    ) : (
                      "KẾT THÚC"
                    )
                  ) : match.active === i ? (
                    <>
                      <span />
                      ĐANG ĐÁNH
                    </>
                  ) : (
                    "CHỜ LƯỢT"
                  )}
                </span>
              </div>
              <h2>{p.name}</h2>
              <span className="player-description">
                {i === 0 ? "Khai cuộc · " : ""}
                {["Bi trắng", "Bi vàng", "Bi xanh", "Bi đỏ"][i]}
              </span>
              <button
                className="big-score"
                onClick={() => point(1)}
                disabled={
                  match.active !== i ||
                  match.finished ||
                  score(p) >= match.target
                }
                aria-label={`Cộng 1 điểm cho ${p.name}`}
              >
                {String(score(p)).padStart(2, "0")}
              </button>
              <div className="target-progress">
                <span
                  style={{
                    width: `${Math.min(100, (score(p) / match.target) * 100)}%`,
                  }}
                />
              </div>
              <div className="score-caption">
                <span>ĐIỂM SỐ</span>
                <span>/ {match.target}</span>
              </div>
              <div className="player-stats">
                <div>
                  <span>
                    AVG <ArrowUpRight size={12} />
                  </span>
                  <strong>{average(p).toFixed(3)}</strong>
                </div>
                <div>
                  <span>SERIES CAO NHẤT</span>
                  <strong>{highRun(p)}</strong>
                </div>
                <div>
                  <span>LƯỢT ĐÃ XONG</span>
                  <strong>{p.runs.length}</strong>
                </div>
              </div>
              <div className="point-controls">
                <button
                  disabled={match.active !== i || p.run === 0 || match.finished}
                  onClick={() => point(-1)}
                  aria-label={`Trừ 1 điểm của ${p.name}`}
                >
                  <Minus size={18} />
                </button>
                {[1, 2, 5].map((n) => (
                  <button
                    key={n}
                    disabled={
                      match.active !== i ||
                      match.finished ||
                      score(p) >= match.target
                    }
                    onClick={() => point(n)}
                    className={n === 1 ? "primary-point" : ""}
                  >
                    <Plus size={16} />
                    {n}
                  </button>
                ))}
              </div>
            </article>
          ))}
          <div className="versus">VS</div>
          <div className="turn-bar">
            <div>
              <span className={`ball ball-${match.active}`} />
              <span>
                {match.finished ? (
                  "Trận đấu đã kết thúc"
                ) : (
                  <>
                    <b>{current.name}</b> đang ở bàn
                  </>
                )}
                <small>
                  {match.finished ? (
                    "Xem lại diễn biến trận đấu bên dưới"
                  ) : (
                    <>
                      Series hiện tại <b>{current.run}</b>
                    </>
                  )}
                </small>
              </span>
            </div>
            <button onClick={nextTurn} disabled={match.finished}>
              {match.finished ? (
                <>
                  <Check size={18} /> Hoàn tất
                </>
              ) : (
                <>
                  {" "}
                  {score(current) >= match.target || match.equalizing
                    ? "Chốt lượt cơ"
                    : "Kết thúc lượt"}{" "}
                  <ArrowRight size={18} />
                </>
              )}
            </button>
          </div>
        </div>

        <aside className={`clock-panel ${remaining <= 10 ? "urgent" : ""}`}>
          <div className="panel-label">
            <span>
              <Clock3 size={16} /> SHOT CLOCK
            </span>
            <span className="clock-status">
              {match.finished
                ? "HOÀN TẤT"
                : expired
                  ? "HẾT GIỜ"
                  : running
                    ? "ĐANG CHẠY"
                    : "TẠM DỪNG"}
            </span>
          </div>
          <div className="clock-face">
            <svg viewBox="0 0 220 220" aria-hidden="true">
              <circle className="clock-track" cx="110" cy="110" r="98" />
              <circle
                className="clock-progress"
                cx="110"
                cy="110"
                r="98"
                strokeDasharray={616}
                strokeDashoffset={616 * (1 - Math.min(1, remaining / duration))}
              />
            </svg>
            <div>
              <strong role="timer" aria-label={`Còn ${remaining} giây`}>
                {String(remaining).padStart(2, "0")}
              </strong>
              <span>{expired ? "XÁC NHẬN ĐỔI LƯỢT" : "GIÂY CÒN LẠI"}</span>
            </div>
          </div>
          <div className="duration-picker" aria-label="Thời gian mỗi cú đánh">
            {[40, 50, 60].map((n) => (
              <button
                key={n}
                aria-pressed={duration === n}
                className={duration === n ? "selected" : ""}
                onClick={() => {
                  setDuration(n);
                  setRemaining(n);
                  deadline.current = Date.now() + n * 1000;
                }}
              >
                {n}
                <small>s</small>
              </button>
            ))}
          </div>
          <div className="clock-actions">
            <button
              className="clock-play"
              onClick={toggleClock}
              disabled={match.finished}
            >
              {running ? <Pause size={16} /> : <Play size={16} />}
              {running ? "Tạm dừng" : expired ? "Chạy lại" : "Bắt đầu"}
            </button>
            <button
              className="icon-button"
              onClick={() => resetClock()}
              disabled={match.finished}
              aria-label="Reset đồng hồ"
            >
              <RotateCcw size={17} />
            </button>
          </div>
          <button
            className="extension-button"
            disabled={current.extensions === 0 || match.finished || expired}
            onClick={() => {
              commit({
                ...match,
                players: match.players.map((p, i) =>
                  i === match.active
                    ? { ...p, extensions: p.extensions - 1 }
                    : p,
                ),
              });
              const left = running
                ? Math.max(0, Math.ceil((deadline.current - Date.now()) / 1000))
                : remaining;
              setRemaining(left + duration);
              deadline.current = Date.now() + (left + duration) * 1000;
            }}
          >
            <Zap size={14} /> Gia hạn +{duration}s{" "}
            <span>{current.extensions}/2</span>
          </button>
          <p className="clock-note">
            <span />
            Cảnh báo khi còn 10 giây
            <br />
            Tự reset sau mỗi điểm & đổi lượt
          </p>
        </aside>
      </section>

      <section className="history-panel">
        <div className="history-header">
          <div className="tabs">
            <button
              className={tab === "innings" ? "selected" : ""}
              onClick={() => setTab("innings")}
            >
              <History size={16} />
              Diễn biến trận đấu
            </button>
            <button
              className={tab === "stats" ? "selected" : ""}
              onClick={() => setTab("stats")}
            >
              Thống kê
            </button>
          </div>
          <button
            className="undo-button"
            onClick={undo}
            disabled={!history.length}
          >
            <Undo2 size={15} />
            <span>Hoàn tác</span>
          </button>
        </div>
        {tab === "innings" ? (
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>CƠ THỦ / LƯỢT</th>
                  {Array.from({ length: rows }, (_, i) => (
                    <th key={i}>{String(i + 1).padStart(2, "0")}</th>
                  ))}
                  <th>TỔNG</th>
                </tr>
              </thead>
              <tbody>
                {match.players.map((p, i) => (
                  <tr key={i}>
                    <th>
                      <span className={`ball ball-${i}`} />
                      {p.name}
                    </th>
                    {Array.from({ length: rows }, (_, r) => (
                      <td
                        key={r}
                        className={
                          !match.finished &&
                          match.active === i &&
                          p.runs.length === r
                            ? "current-cell"
                            : ""
                        }
                      >
                        {p.runs[r] ??
                          (!match.finished &&
                          match.active === i &&
                          p.runs.length === r
                            ? p.run
                            : "—")}
                      </td>
                    ))}
                    <td className="total-cell">{score(p)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="stats-detail">
            {match.players.map((p, i) => (
              <div key={i}>
                <span className={`ball ball-${i}`} />
                <b>{p.name}</b>
                <span>
                  AVG <strong>{average(p).toFixed(3)}</strong>
                </span>
                <span>
                  High run <strong>{highRun(p)}</strong>
                </span>
                <span>
                  Còn lại{" "}
                  <strong>{Math.max(0, match.target - score(p))}</strong>
                </span>
              </div>
            ))}
          </div>
        )}
        <div className="history-foot">
          <span>
            <span className="tiny-dot" />
            {match.finished
              ? "Kết quả trận đấu"
              : `Lượt cơ ${String(inning).padStart(2, "0")} đang diễn ra`}
          </span>
          <span>
            AVG = điểm / lượt đã xong (cộng lượt hiện tại nếu đã ghi điểm)
          </span>
        </div>
      </section>
      <footer className="footer">
        <span>
          CAROM CLUB <span> / </span> MADE FOR THE GAME.
        </span>
        <span>Chính xác từng điểm. Trọn vẹn từng trận.</span>
      </footer>

      {settings && (
        <div className="modal-backdrop" onClick={() => setSettings(false)}>
          <section
            className="settings-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="settings-title"
            onClick={(e) => e.stopPropagation()}
            onKeyDown={(e) => {
              if (e.key === "Escape") setSettings(false);
            }}
          >
            <div className="modal-title">
              <div>
                <div className="eyebrow">TRẬN ĐẤU MỚI</div>
                <h2 id="settings-title">Thiết lập bàn đấu</h2>
              </div>
              <button
                className="icon-button"
                onClick={() => setSettings(false)}
                aria-label="Đóng thiết lập"
                autoFocus
              >
                <X size={20} />
              </button>
            </div>
            <label className="field-label">
              Chế độ thi đấu
              <select
                value={professional ? "pro" : "practice"}
                onChange={(e) => {
                  const pro = e.target.value === "pro";
                  setProfessional(pro);
                  if (pro) setNames((n) => n.slice(0, 2));
                }}
              >
                <option value="pro">
                  Chuyên nghiệp · 2 cơ thủ · có lượt cơ đều
                </option>
                <option value="practice">Tập luyện · 2–4 cơ thủ</option>
              </select>
            </label>
            {!professional && (
              <label className="field-label">
                Số cơ thủ
                <select
                  value={names.length}
                  onChange={(e) =>
                    setNames(
                      Array.from(
                        { length: +e.target.value },
                        (_, i) => names[i] || `Cơ thủ 0${i + 1}`,
                      ),
                    )
                  }
                >
                  {[2, 3, 4].map((n) => (
                    <option key={n}>{n}</option>
                  ))}
                </select>
              </label>
            )}
            <div className="name-fields">
              {names.map((name, i) => (
                <label className="field-label" key={i}>
                  Cơ thủ 0{i + 1}
                  <input
                    value={name}
                    maxLength={30}
                    onChange={(e) =>
                      setNames((n) =>
                        n.map((v, j) => (i === j ? e.target.value : v)),
                      )
                    }
                  />
                </label>
              ))}
            </div>
            <label className="field-label">
              Điểm chạm
              <select
                value={target}
                onChange={(e) => setTarget(+e.target.value)}
              >
                {[15, 20, 30, 40, 50, 60, 100].map((n) => (
                  <option key={n} value={n}>
                    {n} điểm
                  </option>
                ))}
              </select>
            </label>
            <p className="settings-note">
              Chuyên nghiệp: mỗi cơ thủ có 2 lần gia hạn. Nếu cơ thủ khai cuộc
              chạm điểm trước, đối thủ có một lượt cơ đều. Đồng hồ áp dụng cho
              từng cú đánh.
            </p>
            {started && (
              <p className="reset-warning">
                {confirmReset
                  ? "Xác nhận tạo trận mới? Điểm và lịch sử hiện tại sẽ được xóa."
                  : "Tạo trận mới sẽ thay thế điểm và lịch sử hiện tại."}
              </p>
            )}
            <button
              className="new-match-button"
              onClick={() => {
                if (started && !confirmReset) setConfirmReset(true);
                else newMatch();
              }}
            >
              {started && confirmReset
                ? "Xác nhận tạo trận mới"
                : "Bắt đầu trận mới"}
              <ArrowRight size={18} />
            </button>
          </section>
        </div>
      )}
    </main>
  );
}
