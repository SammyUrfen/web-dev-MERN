// controllers/userController.js

// In-memory store
let users = []; // { id, name, email, age }
const { randomUUID } = require('crypto');

// Helpers
function findIndexById(id) {
  return users.findIndex(u => u.id === id);
}

exports.listUsers = (req, res) => {
  // pagination via query params
  const page = Math.max(1, parseInt(req.query.page) || 1);
  const limit = Math.max(1, parseInt(req.query.limit) || 10);
  const start = (page - 1) * limit;

  // optional basic filter ?name=abc
  let filtered = users;
  if (req.query.name) {
    const q = req.query.name.toLowerCase();
    filtered = filtered.filter(u => u.name && u.name.toLowerCase().includes(q));
  }

  const paginated = filtered.slice(start, start + limit);
  res.json({
    success: true,
    page,
    limit,
    total: filtered.length,
    data: paginated
  });
};

exports.createUser = (req, res) => {
  const { name, email, age } = req.body || {};

  // Basic validation
  if (!name || !email) {
    return res.status(400).json({ success: false, error: 'name and email are required' });
  }

  // Optional duplicate check by email
  if (users.some(u => u.email === email)) {
    return res.status(409).json({ success: false, error: 'email already exists' });
  }

  const newUser = {
    id: randomUUID(),
    name,
    email,
    age: typeof age === 'number' ? age : (age ? Number(age) : undefined),
    createdAt: new Date().toISOString()
  };

  users.push(newUser);
  // 201 Created + Location header
  res.status(201)
    .location(`/users/${newUser.id}`)
    .json({ success: true, data: newUser });
};

exports.getUser = (req, res) => {
  const id = req.params.id;
  const user = users.find(u => u.id === id);
  if (!user) return res.status(404).json({ success: false, error: 'User not found' });
  res.json({ success: true, data: user });
};

exports.replaceUser = (req, res) => {
  const id = req.params.id;
  const idx = findIndexById(id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'User not found' });

  const { name, email, age } = req.body || {};
  if (!name || !email) return res.status(400).json({ success: false, error: 'name and email required' });

  // overwrite (replace)
  const updated = {
    id,
    name,
    email,
    age: typeof age === 'number' ? age : (age ? Number(age) : undefined),
    updatedAt: new Date().toISOString()
  };
  users[idx] = updated;
  res.json({ success: true, data: updated });
};

exports.updateUser = (req, res) => {
  // PATCH - partial update
  const id = req.params.id;
  const idx = findIndexById(id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'User not found' });

  const user = users[idx];
  const { name, email, age } = req.body || {};

  // If email provided and duplicates another user, block (simple check)
  if (email && users.some(u => u.email === email && u.id !== id)) {
    return res.status(409).json({ success: false, error: 'email already in use' });
  }

  const updated = {
    ...user,
    ...(name !== undefined ? { name } : {}),
    ...(email !== undefined ? { email } : {}),
    ...(age !== undefined ? { age: Number(age) } : {}),
    updatedAt: new Date().toISOString()
  };

  users[idx] = updated;
  res.json({ success: true, data: updated });
};

exports.deleteUser = (req, res) => {
  const id = req.params.id;
  const idx = findIndexById(id);
  if (idx === -1) return res.status(404).json({ success: false, error: 'User not found' });

  users.splice(idx, 1);
  // 204 No Content is appropriate — send no body
  res.status(204).send();
};
