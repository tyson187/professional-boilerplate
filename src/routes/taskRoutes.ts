import { Router } from 'express';
import { TaskController } from '../controllers/taskController';
import { authMiddleware } from '../middleware/auth';
import { asyncHandler } from '../utils/asyncHandler';

export const taskRoutes = Router();

taskRoutes.use(authMiddleware);

taskRoutes.get('/', asyncHandler(TaskController.getAll));
taskRoutes.get('/assignees', asyncHandler(TaskController.getAssignees));
taskRoutes.post('/', asyncHandler(TaskController.create));
taskRoutes.post('/summarize', asyncHandler(TaskController.summarize));
taskRoutes.put('/:id', asyncHandler(TaskController.update));
taskRoutes.patch('/:id', asyncHandler(TaskController.update));
taskRoutes.delete('/:id', asyncHandler(TaskController.delete));