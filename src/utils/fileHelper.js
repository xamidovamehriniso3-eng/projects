const fs = require('fs/promises');
const path = require('path');

const DATA_DIR = path.join(__dirname, '../../data');

/**
 * Berilgan JSON faylni o'qib, JS massiv/obyekt sifatida qaytaradi.
 * Agar fayl mavjud bo'lmasa, bo'sh massiv qaytaradi.
 */
async function readJSON(filename) {
  const filePath = path.join(DATA_DIR, filename);
  try {
    const raw = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(raw);
  } catch (err) {
    if (err.code === 'ENOENT') return [];
    throw err;
  }
}

/**
 * Berilgan ma'lumotni JSON fayliga chiroyli formatda yozadi.
 */
async function writeJSON(filename, data) {
  const filePath = path.join(DATA_DIR, filename);
  await fs.writeFile(filePath, JSON.stringify(data, null, 2), 'utf-8');
}