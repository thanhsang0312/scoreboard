export type Player = {
  name: string;
  runs: number[];
  run: number;
  extensions: number;
};
export type Match = {
  players: Player[];
  active: number;
  target: number;
  professional: boolean;
  equalizing: boolean;
  finished: boolean;
};
export function createMatch(
  names = ["Cơ thủ 01", "Cơ thủ 02"],
  target = 40,
  professional = true,
): Match {
  return {
    players: names.map((name) => ({ name, runs: [], run: 0, extensions: 2 })),
    active: 0,
    target,
    professional,
    equalizing: false,
    finished: false,
  };
}
export const score = (p: Player) => p.runs.reduce((sum, n) => sum + n, p.run);
export const highRun = (p: Player) => Math.max(0, p.run, ...p.runs);
export const average = (p: Player) =>
  score(p) / (p.runs.length + (p.run > 0 ? 1 : 0) || 1);
export function addPoints(match: Match, amount: number): Match {
  if (match.finished) return match;
  return {
    ...match,
    players: match.players.map((p, i) =>
      i === match.active
        ? {
            ...p,
            run: Math.max(
              0,
              Math.min(p.run + amount, match.target - (score(p) - p.run)),
            ),
          }
        : p,
    ),
  };
}
export function endTurn(match: Match): Match {
  if (match.finished) return match;
  const players = match.players.map((p, i) =>
    i === match.active ? { ...p, runs: [...p.runs, p.run], run: 0 } : p,
  );
  const reached = score(players[match.active]) >= match.target;
  const equalizing = match.professional && match.active === 0 && reached;
  const finished = match.equalizing || (reached && !equalizing);
  return {
    ...match,
    players,
    active: finished ? match.active : (match.active + 1) % players.length,
    equalizing,
    finished,
  };
}
