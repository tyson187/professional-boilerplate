import { Request, Response } from 'express';
import { AppDataSource } from '../config/data-source';
import { Task } from '../entities/Task';
import { User } from '../entities/User';
import { sendSuccess, sendCreated, sendNoContent } from '../utils/response';

const taskRepo = () => AppDataSource.getRepository(Task);
const userRepo = () => AppDataSource.getRepository(User);

export class TaskController {
    static async getAll(req: Request, res: Response) {
        const isAdminUser = (req as any).user?.role?.toLowerCase() === 'admin';
        const tasks = await taskRepo().find({
            where: isAdminUser ? {} : { disabled: false },
            relations: { assignee: true },
            order: { createdAt: 'DESC' },
        });
        return sendSuccess(res, tasks);
    }

    static async getAssignees(req: Request, res: Response) {
        const users = await userRepo().find({
            select: { id: true, name: true, email: true, role: true },
            order: { name: 'ASC' },
        });
        return sendSuccess(res, users);
    }

    static async create(req: Request, res: Response) {
        const { title, description, priority, dueDate, assigneeId } = req.body;
        const task = taskRepo().create({
            title,
            description: description ?? null,
            priority: priority || 'Low',
            status: 'pending',
            dueDate: dueDate || null,
            assigneeId: assigneeId ? Number(assigneeId) : null,
        });
        const saved = await taskRepo().save(task);
        const fullTask = await taskRepo().findOne({
            where: { id: saved.id },
            relations: { assignee: true },
        });
        return sendCreated(res, fullTask ?? saved, 'Task created successfully');
    }

    static async update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const task = await taskRepo().findOne({ where: { id } });
        if (!task) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }

        const isAdminUser = (req as any).user?.role?.toLowerCase() === 'admin';
        const { title, description, priority, status, disabled, dueDate, assigneeId } = req.body;
        if (title !== undefined) task.title = title;
        if (description !== undefined) task.description = description;
        if (priority !== undefined) task.priority = priority;
        if (status !== undefined) task.status = status.toLowerCase();
        if (disabled !== undefined && isAdminUser) task.disabled = Boolean(disabled);
        if (dueDate !== undefined) task.dueDate = dueDate;
        if (assigneeId !== undefined) task.assigneeId = assigneeId ? Number(assigneeId) : null;
        const updated = await taskRepo().save(task);
        const fullTask = await taskRepo().findOne({
            where: { id: updated.id },
            relations: { assignee: true },
        });
        return sendSuccess(res, fullTask ?? updated, 'Task updated successfully');
    }

    static async delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        const result = await taskRepo().delete(id);
        if (!result.affected) {
            return res.status(404).json({ success: false, message: 'Task not found' });
        }
        return sendNoContent(res);
    }

    static async summarize(req: Request, res: Response) {
        const tasks = await taskRepo().find({ relations: { assignee: true } });
        const activeTasks = tasks.filter((t) => !t.disabled);
        const total = activeTasks.length;
        const pending = activeTasks.filter((t) => t.status !== 'done');
        const done = activeTasks.filter((t) => t.status === 'done');
        const highPriority = pending.filter((t) => t.priority === 'High');

        const overview =
            total === 0
                ? 'There are currently no active tasks on your board.'
                : `You have ${total} active task(s): ${pending.length} pending and ${done.length} completed.`;

        const priorityFocus =
            highPriority.length > 0
                ? `Focus on ${highPriority.length} high-priority pending task(s): ${highPriority
                    .map((t) => `"${t.title}"`)
                    .join(', ')}.`
                : pending.length > 0
                    ? `No high-priority blockers—next up is "${pending[0].title}" (${pending[0].priority} priority).`
                    : 'All active tasks are completed! Nothing urgent pending.';

        const nextStepIdea =
            pending.length > 0
                ? `Review due dates on your ${pending.length} pending task(s) and assign any unassigned items.`
                : 'Create a new task or review completed tasks to plan your next sprint.';

        return sendSuccess(res, {
            overview,
            priorityFocus,
            nextStepIdea,
        });
    }
}