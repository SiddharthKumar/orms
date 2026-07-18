const fs = require('fs');
const path = require('path');

const DB_FILE = path.join(__dirname, 'data.json');

// Read current data
function readData() {
  try {
    const data = fs.readFileSync(DB_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    console.error('Error reading database:', error);
    return {};
  }
}

// Write data to file
function writeData(data) {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf-8');
  } catch (error) {
    console.error('Error writing database:', error);
  }
}

// Generic get all
function getAll(collection) {
  const data = readData();
  return data[collection] || [];
}

// Generic get by ID
function getById(collection, id) {
  const items = getAll(collection);
  return items.find((item) => item.id === id);
}

// Generic insert
function insert(collection, item) {
  const data = readData();
  if (!data[collection]) data[collection] = [];
  data[collection].push(item);
  writeData(data);
  return item;
}

// Generic update
function update(collection, id, updates) {
  const data = readData();
  const items = data[collection] || [];
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return null;

  items[index] = { ...items[index], ...updates };
  writeData(data);
  return items[index];
}

// Generic delete
function remove(collection, id) {
  const data = readData();
  const items = data[collection] || [];
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) return false;

  items.splice(index, 1);
  writeData(data);
  return true;
}

module.exports = {
  readData,
  writeData,
  getAll,
  getById,
  insert,
  update,
  remove,
};
