import * as SQLite from "expo-sqlite";

let database: SQLite.SQLiteDatabase | null = null;

export async function initDatabase(): Promise<SQLite.SQLiteDatabase> {
  if (database) return database;
  database = await SQLite.openDatabaseAsync("jarvis.db");
  await database.execAsync(`
    PRAGMA journal_mode = WAL;
    CREATE TABLE IF NOT EXISTS conversations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      role TEXT NOT NULL CHECK(role IN ('user','assistant')),
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS memories (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
      updated_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS notes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      content TEXT NOT NULL,
      created_at TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP
    );
    CREATE TABLE IF NOT EXISTS reminders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      due_at TEXT NOT NULL,
      notification_id TEXT,
      completed INTEGER NOT NULL DEFAULT 0
    );
  `);
  return database;
}

export async function saveMessage(role: "user" | "assistant", content: string): Promise<void> {
  const db = await initDatabase();
  await db.runAsync("INSERT INTO conversations (role, content) VALUES (?, ?)", role, content);
}

export async function getRecentMessages(limit = 30): Promise<Array<{role: string; content: string}>> {
  const db = await initDatabase();
  return db.getAllAsync<{role: string; content: string}>(
    "SELECT role, content FROM conversations ORDER BY id DESC LIMIT ?", limit
  );
}

export async function saveMemory(title: string, content: string): Promise<void> {
  const db = await initDatabase();
  await db.runAsync("INSERT INTO memories (title, content) VALUES (?, ?)", title, content);
}

export async function deleteAllLocalData(): Promise<void> {
  const db = await initDatabase();
  await db.execAsync("DELETE FROM conversations; DELETE FROM memories; DELETE FROM notes; DELETE FROM reminders;");
}

export type JarvisNote = {
  id: number;
  title: string;
  content: string;
  created_at: string;
};

export async function saveNote(title: string, content: string): Promise<void> {
  const db = await initDatabase();
  await db.runAsync(
    "INSERT INTO notes (title, content) VALUES (?, ?)",
    title.trim(),
    content.trim()
  );
}

export async function getNotes(): Promise<JarvisNote[]> {
  const db = await initDatabase();
  return db.getAllAsync<JarvisNote>(
    "SELECT id, title, content, created_at FROM notes ORDER BY id DESC"
  );
}

export async function deleteNote(id: number): Promise<void> {
  const db = await initDatabase();
  await db.runAsync("DELETE FROM notes WHERE id = ?", id);
}


export type JarvisMessage = {
  id: number;
  role: "user" | "assistant";
  content: string;
  created_at: string;
};

export async function getConversationHistory(limit = 40): Promise<JarvisMessage[]> {
  const db = await initDatabase();
  const safeLimit = Math.max(1, Math.min(200, Math.floor(limit)));
  return db.getAllAsync<JarvisMessage>(
    "SELECT id, role, content, created_at FROM conversations ORDER BY id DESC LIMIT ?",
    safeLimit
  ).then((rows) => rows.reverse());
}

export async function clearConversationHistory(): Promise<void> {
  const db = await initDatabase();
  await db.runAsync("DELETE FROM conversations");
}
