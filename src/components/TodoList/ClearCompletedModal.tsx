import React, { useState, useEffect } from 'react';
import type { TodoItem } from '../../types/todo';
import { PriorityBadge } from '../common/PriorityBadge';
import styles from './ClearCompletedModal.module.css';

interface ClearCompletedModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (ids: string[]) => void;
  completedTodos: TodoItem[];
}

export const ClearCompletedModal: React.FC<ClearCompletedModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  completedTodos
}) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());

  useEffect(() => {
    if (isOpen) {
      setSelectedIds(new Set(completedTodos.map(t => t.id)));
    }
  }, [isOpen, completedTodos]);

  const handleToggle = (id: string) => {
    const newSelected = new Set(selectedIds);
    if (newSelected.has(id)) {
      newSelected.delete(id);
    } else {
      newSelected.add(id);
    }
    setSelectedIds(newSelected);
  };

  const handleSelectAll = () => {
    if (selectedIds.size === completedTodos.length) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(completedTodos.map(t => t.id)));
    }
  };

  const handleConfirm = () => {
    onConfirm(Array.from(selectedIds));
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className={styles.overlay} onClick={onClose}>
      <div className={styles.modal} onClick={(e) => e.stopPropagation()}>
        <div className={styles.header}>
          <h2 className={styles.title}>清除已完成任务</h2>
          <button className={styles.close} onClick={onClose}>×</button>
        </div>

        <div className={styles.content}>
          <div className={styles.selectAllRow}>
            <label className={styles.selectAllLabel}>
              <input
                type="checkbox"
                className={styles.checkbox}
                checked={selectedIds.size === completedTodos.length && completedTodos.length > 0}
                onChange={handleSelectAll}
              />
              <span>全选 ({selectedIds.size}/{completedTodos.length})</span>
            </label>
          </div>

          <div className={styles.list}>
            {completedTodos.length === 0 ? (
              <div className={styles.empty}>没有已完成的任务</div>
            ) : (
              completedTodos.map(todo => (
                <div key={todo.id} className={styles.item}>
                  <label className={styles.itemLabel}>
                    <input
                      type="checkbox"
                      className={styles.checkbox}
                      checked={selectedIds.has(todo.id)}
                      onChange={() => handleToggle(todo.id)}
                    />
                    <div className={styles.itemContent}>
                      <div className={styles.itemHeader}>
                        <span className={styles.itemTitle}>{todo.title}</span>
                        <PriorityBadge priority={todo.priority} size="sm" />
                      </div>
                      {todo.description && (
                        <p className={styles.itemDescription}>{todo.description}</p>
                      )}
                      <div className={styles.itemDate}>
                        {todo.startDate}
                        {todo.endDate && todo.endDate > todo.startDate && ` ~ ${todo.endDate}`}
                      </div>
                    </div>
                  </label>
                </div>
              ))
            )}
          </div>
        </div>

        <div className={styles.footer}>
          <button className={styles.cancelButton} onClick={onClose}>
            取消
          </button>
          <button
            className={styles.confirmButton}
            onClick={handleConfirm}
            disabled={selectedIds.size === 0}
          >
            确定清除 ({selectedIds.size})
          </button>
        </div>
      </div>
    </div>
  );
};
