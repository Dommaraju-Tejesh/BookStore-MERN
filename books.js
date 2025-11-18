const express = require('express');
const { body, validationResult } = require('express-validator');
const router = express.Router();
const ctrl = require('../controllers/bookController');

// validation middlewares
const validateBook = [
  body('title').notEmpty().withMessage('Title is required'),
  body('author').notEmpty().withMessage('Author is required'),
  body('price').optional().isFloat({ min: 0 }).withMessage('Price must be a positive number'),
  (req, res, next) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(422).json({ success: false, errors: errors.array() });
    }
    next();
  }
];

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', validateBook, ctrl.create);
router.put('/:id', validateBook, ctrl.update);
router.delete('/:id', ctrl.remove);

module.exports = router;
