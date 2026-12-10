import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    CreateDateColumn,
    UpdateDateColumn
} from 'typeorm';
import { User } from './User';

export type TaskPriority = 'Low' | 'Medium' | 'High';
export type TaskStatus = 'pending' | 'done';

@Entity('tasks')
export class Task {
    @PrimaryGeneratedColumn()
    id!: number;

    @Column({ length: 150 })
    title!: string;

    @Column({ type: 'text', nullable: true })
    description: string | null = null;

    @Column({ type: 'varchar', length: 20, default: 'Low' })
    priority: TaskPriority = 'Low';

    @Column({ type: 'varchar', length: 20, default: 'pending' })
    status: TaskStatus = 'pending';

    @Column({ type: 'date', nullable: true })
    dueDate: string | null = null;

    @Column({ type: 'int', nullable: true })
    assigneeId: number | null = null;

    @ManyToOne(() => User, { nullable: true, onDelete: 'SET NULL' })
    @JoinColumn({ name: 'assigneeId' })
    assignee?: User | null;

    @CreateDateColumn()
    createdAt!: Date;

    @UpdateDateColumn()
    updatedAt!: Date;

    @Column({ default: false })
    disabled: boolean = false;
}