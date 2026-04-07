export class InMemoryGameRepository {
  constructor() {
    this.sessions = new Map();
    this.leaderboardEntries = [];
  }

  saveSession(session) {
    this.sessions.set(session.id, session);
    return session;
  }

  findSessionById(sessionId) {
    return this.sessions.get(sessionId) ?? null;
  }

  appendLeaderboardEntry(entry) {
    this.leaderboardEntries.push(entry);
    this.leaderboardEntries.sort((left, right) => {
      if (left.turns !== right.turns) {
        return left.turns - right.turns;
      }

      return new Date(left.completedAt) - new Date(right.completedAt);
    });
  }

  listLeaderboard(limit = 10) {
    return this.leaderboardEntries.slice(0, limit);
  }

  reset() {
    this.sessions.clear();
    this.leaderboardEntries.length = 0;
  }
}
