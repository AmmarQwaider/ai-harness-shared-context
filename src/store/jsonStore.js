import fs from 'node:fs';
import path from 'node:path';

const DEFAULT_DATA = () => ({
  tasks: [],
  activities: [],
});

/**
 * Lightweight JSON file-backed store for TaskFlow Mini.
 * Ensures the parent directory and initial JSON structure exist on initialization.
 */
export class JsonStore {
  constructor(filePath) {
    this.filePath = path.resolve(filePath);
    this.#ensureFile();
  }

  #ensureFile() {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (!fs.existsSync(this.filePath)) {
      fs.writeFileSync(this.filePath, JSON.stringify(DEFAULT_DATA(), null, 2), 'utf8');
    }
  }

  read() {
    this.#ensureFile();
    const raw = fs.readFileSync(this.filePath, 'utf8');
    const parsed = JSON.parse(raw);
    return {
      tasks: Array.isArray(parsed.tasks) ? parsed.tasks : [],
      activities: Array.isArray(parsed.activities) ? parsed.activities : [],
    };
  }

  write(data) {
    this.#ensureFile();
    const normalized = {
      tasks: Array.isArray(data.tasks) ? data.tasks : [],
      activities: Array.isArray(data.activities) ? data.activities : [],
    };
    fs.writeFileSync(this.filePath, JSON.stringify(normalized, null, 2), 'utf8');
    return normalized;
  }

  reset() {
    return this.write(DEFAULT_DATA());
  }
}
