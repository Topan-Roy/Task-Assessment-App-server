import { Router } from 'express';
import { categoryController } from '../controllers/category.controller';

const router = Router();

/**
 * Category Routes
 * All routes are prefixed with /categories
 */

// GET /categories - Get all categories
router.get('/', categoryController.getAll);

// GET /categories/:id - Get category by ID
router.get('/:id', categoryController.getById);

// POST /categories - Create a new category
router.post('/', categoryController.create);

// PUT /categories/:id - Update a category
router.put('/:id', categoryController.update);

// DELETE /categories/:id - Delete a category
router.delete('/:id', categoryController.delete);

export default router;