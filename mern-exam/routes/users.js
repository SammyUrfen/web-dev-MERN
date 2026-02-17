// routes/users.js
const router = require('express').Router();
const ctrl = require('../controllers/userController');

router.get('/', ctrl.listUsers);        // GET /users
router.post('/', ctrl.createUser);      // POST /users
router.get('/:id', ctrl.getUser);       // GET /users/:id
router.put('/:id', ctrl.replaceUser);   // PUT /users/:id (replace)
router.patch('/:id', ctrl.updateUser);  // PATCH /users/:id (partial)
router.delete('/:id', ctrl.deleteUser);// DELETE /users/:id

module.exports = router;
