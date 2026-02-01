import React, { useState, useEffect } from 'react';
import type { KeyboardEvent } from 'react';
import type { TodoFormData } from '../../types/todo';
import { Priority } from '../../types/todo';
import { PRIORITY_OPTIONS } from '../../constants/priorities';
import { CustomSelect } from '../common/CustomSelect';
import styles from './TodoForm.module.css';

interface TodoFormProps {
  selectedDate: string;
  onSubmit: (data: TodoFormData) => void;
  onCancel?: () => void;
  isOpen?: boolean;
}

export const TodoForm: React.FC<TodoFormProps> = ({ selectedDate, onSubmit, onCancel, isOpen }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.NORMAL);
  const [startDate, setStartDate] = useState(selectedDate);
  const [endDate, setEndDate] = useState(selectedDate);

  useEffect(() => {
    if (isOpen) {
      setTitle('');
      setDescription('');
      setPriority(Priority.NORMAL);
      setStartDate(selectedDate);
      setEndDate(selectedDate);
    }
  }, [isOpen, selectedDate]);

  const handleSubmit = () => {
    if (title.trim()) {
      onSubmit({
        title: title.trim(),
        description: description.trim() || undefined,
        startDate,
        endDate: endDate || undefined,
        priority
      });
      setTitle('');
      setDescription('');
      setPriority(Priority.NORMAL);
      setStartDate(selectedDate);
      setEndDate(selectedDate);
    }
  };

  const handleCancel = () => {
    setTitle('');
    setDescription('');
    setPriority(Priority.NORMAL);
    setStartDate(selectedDate);
    setEndDate(selectedDate);
    onCancel?.();
  };

  const handleKeyDown = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className={styles.form}>
      <input
        type="text"
        className={styles.input}
        placeholder="任务标题"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onKeyDown={handleKeyDown}
        autoFocus
      />
      <textarea
        className={styles.textarea}
        placeholder="描述（可选）"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows={3}
      />
      <div className={styles.dateSection}>
        <div className={styles.dateRow}>
          <label className={styles.dateLabel}>开始日期</label>
          <input
            type="date"
            className={styles.dateInput}
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
          />
        </div>
        <div className={styles.dateRow}>
          <label className={styles.dateLabel}>结束日期</label>
          <input
            type="date"
            className={styles.dateInput}
            value={endDate}
            min={startDate}
            onChange={(e) => setEndDate(e.target.value)}
          />
        </div>
      </div>
      <div className={styles.footer}>
        <CustomSelect
          value={priority}
          onChange={(value) => setPriority(value as Priority)}
          options={PRIORITY_OPTIONS}
          placeholder="选择优先级"
        />
        <div className={styles.actions}>
          {onCancel && (
            <button
              className={styles.cancelButton}
              onClick={handleCancel}
            >
              取消
            </button>
          )}
          <button
            className={styles.button}
            onClick={handleSubmit}
            disabled={!title.trim()}
          >
            确认
          </button>
        </div>
      </div>
    </div>
  );
};
