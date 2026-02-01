import React, { useState } from 'react';
import type { TodoItem as TodoItemType } from '../../types/todo';
import { Priority } from '../../types/todo';
import { PriorityBadge } from '../common/PriorityBadge';
import { CustomSelect } from '../common/CustomSelect';
import styles from './TodoItem.module.css';

interface TodoItemProps {
  todo: TodoItemType;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (id: string, data: { title: string; description?: string; priority: Priority }) => void;
}

export const TodoItem: React.FC<TodoItemProps> = ({ todo, onToggle, onDelete, onEdit }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(todo.title);
  const [editDescription, setEditDescription] = useState(todo.description || '');
  const [editPriority, setEditPriority] = useState<Priority>(todo.priority);

  const handleSave = () => {
    if (editTitle.trim()) {
      onEdit(todo.id, {
        title: editTitle.trim(),
        description: editDescription.trim() || undefined,
        priority: editPriority
      });
      setIsEditing(false);
    }
  };

  const handleCancel = () => {
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditPriority(todo.priority);
    setIsEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSave();
    } else if (e.key === 'Escape') {
      handleCancel();
    }
  };

  if (isEditing) {
    const priorityOptions = [
      { value: 'urgent', label: '紧急' },
      { value: 'important', label: '重要' },
      { value: 'normal', label: '普通' }
    ];

    return (
      <div className={`${styles.item} ${styles.editing}`}>
        <div className={styles.editContent}>
          <input
            type="text"
            className={styles.editInput}
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            onKeyDown={handleKeyDown}
            autoFocus
            placeholder="任务标题"
          />
          <textarea
            className={styles.editTextarea}
            value={editDescription}
            onChange={(e) => setEditDescription(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="描述（可选）"
            rows={2}
          />
          <CustomSelect
            value={editPriority}
            onChange={(value) => setEditPriority(value as Priority)}
            options={priorityOptions}
            placeholder="选择优先级"
            fullWidth={false}
          />
          <div className={styles.editActions}>
            <button className={styles.saveButton} onClick={handleSave}>
              保存
            </button>
            <button className={styles.cancelButton} onClick={handleCancel}>
              取消
            </button>
          </div>
        </div>
      </div>
    );
  }

  const formatDateRange = () => {
    if (todo.endDate && todo.endDate > todo.startDate) {
      return `${todo.startDate} ~ ${todo.endDate}`;
    }
    return todo.startDate;
  };

  return (
    <div
      className={`${styles.item} ${todo.completed ? styles.completed : ''}`}
      data-priority={todo.priority}
    >
      <button
        className={styles.checkbox}
        onClick={() => onToggle(todo.id)}
        aria-label={todo.completed ? '标记为未完成' : '标记为完成'}
      >
        {todo.completed && <span className={styles.checkmark}>✓</span>}
      </button>
      <div className={styles.content}>
        <div className={styles.header}>
          <span className={styles.title}>{todo.title}</span>
          <PriorityBadge priority={todo.priority} size="sm" />
        </div>
        {todo.description && <p className={styles.description}>{todo.description}</p>}
        <div className={styles.dateRange}>{formatDateRange()}</div>
      </div>
      <div className={styles.actions}>
        <button
          className={styles.editButton}
          onClick={() => setIsEditing(true)}
          aria-label="编辑"
        >
          编辑
        </button>
        <button
          className={styles.deleteButton}
          onClick={() => onDelete(todo.id)}
          aria-label="删除"
        >
          删除
        </button>
      </div>
    </div>
  );
};
