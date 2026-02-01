import React, { useState } from 'react';
import type { Priority } from '../../types/todo';
import { useTodos } from '../../contexts/TodoContext';
import { TodoItem } from './TodoItem';
import { TodoForm } from './TodoForm';
import { TodoFilterPanel } from './TodoFilter';
import { ClearCompletedModal } from './ClearCompletedModal';
import { Modal } from '../common/Modal';
import styles from './TodoList.module.css';

export const TodoList: React.FC = () => {
  const {
    selectedDate,
    filteredTodos,
    getTodosForDate,
    addTodo,
    updateTodo,
    deleteTodo,
    deleteTodos,
    toggleTodo,
    filter,
    setFilter,
    todos
  } = useTodos();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isClearModalOpen, setIsClearModalOpen] = useState(false);

  const todosForDate = getTodosForDate(selectedDate) ?? [];
  const completedCount = (todosForDate ?? []).filter(t => t?.completed).length ?? 0;

  const handleAddTodo = (data: { title: string; description?: string; priority: Priority; startDate: string; endDate?: string }) => {
    addTodo(data);
    setIsFormOpen(false);
  };

  const handleUpdateTodo = (id: string, data: { title: string; description?: string; priority: Priority }) => {
    updateTodo(id, data);
  };

  const groupedTodos = {
    urgent: filteredTodos?.filter(t => t.priority === 'urgent') ?? [],
    important: filteredTodos?.filter(t => t.priority === 'important') ?? [],
    normal: filteredTodos?.filter(t => t.priority === 'normal') ?? []
  };

  const completedTodos = todos?.filter(t => t.completed) ?? [];

  const handleClearCompleted = (ids: string[]) => {
    deleteTodos(ids);
  };

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          {selectedDate} 的任务
        </h2>
        <div className={styles.headerActions}>
          <span className={styles.count}>
            {(todosForDate?.length ?? 0)} 个任务
          </span>
          <button
            className={styles.addButton}
            onClick={() => setIsFormOpen(true)}
          >
            + 添加任务
          </button>
        </div>
      </div>

      <TodoFilterPanel
        filter={filter}
        onFilterChange={setFilter}
        completedCount={completedCount}
        onClearCompleted={() => setIsClearModalOpen(true)}
      />

      <div className={styles.tasksWrapper}>
        <div className={styles.list}>
        {(groupedTodos.urgent?.length ?? 0) > 0 && (
          <div className={styles.group}>
            <div className={styles.groupHeader}>
              <span className={styles.groupTitle}>紧急</span>
              <span className={styles.groupCount}>{groupedTodos.urgent?.length ?? 0}</span>
            </div>
            {groupedTodos.urgent?.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={handleUpdateTodo}
              />
            ))}
          </div>
        )}

        {(groupedTodos.important?.length ?? 0) > 0 && (
          <div className={styles.group}>
            <div className={styles.groupHeader}>
              <span className={styles.groupTitle}>重要</span>
              <span className={styles.groupCount}>{groupedTodos.important?.length ?? 0}</span>
            </div>
            {groupedTodos.important?.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={handleUpdateTodo}
              />
            ))}
          </div>
        )}

        {(groupedTodos.normal?.length ?? 0) > 0 && (
          <div className={styles.group}>
            <div className={styles.groupHeader}>
              <span className={styles.groupTitle}>普通</span>
              <span className={styles.groupCount}>{groupedTodos.normal?.length ?? 0}</span>
            </div>
            {groupedTodos.normal?.map(todo => (
              <TodoItem
                key={todo.id}
                todo={todo}
                onToggle={toggleTodo}
                onDelete={deleteTodo}
                onEdit={handleUpdateTodo}
              />
            ))}
          </div>
        )}

        {(filteredTodos?.length ?? 0) === 0 && (
          <div className={styles.empty}>
            {filter.status === 'completed'
              ? '没有已完成的任务'
              : filter.status === 'active'
                ? '没有进行中的任务'
                : filter.priority
                  ? `没有${filter.priority === 'urgent' ? '紧急' : filter.priority === 'important' ? '重要' : '普通'}优先级的任务`
                  : '该日期暂无任务'}
          </div>
        )}
      </div>
      </div>

      <Modal
        isOpen={isFormOpen}
        onClose={() => setIsFormOpen(false)}
        title="添加新任务"
      >
        <TodoForm
          selectedDate={selectedDate}
          onSubmit={handleAddTodo}
          onCancel={() => setIsFormOpen(false)}
          isOpen={isFormOpen}
        />
      </Modal>

      <ClearCompletedModal
        isOpen={isClearModalOpen}
        onClose={() => setIsClearModalOpen(false)}
        onConfirm={handleClearCompleted}
        completedTodos={completedTodos}
      />
    </div>
  );
};
