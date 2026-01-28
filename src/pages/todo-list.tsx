import { useState } from 'react';
import { Button, Input, List, Card, Row, Col, Space, Empty, Statistic, Tag } from 'antd';
import { DeleteOutlined, EditOutlined, CheckCircleOutlined, PlusOutlined } from '@ant-design/icons';

export default function TodoList() {
  const [todos, setTodos] = useState<{ id: number; text: string; done: boolean }[]>(() => {
    const data = localStorage.getItem('todos');
    return data ? JSON.parse(data) : [];
  });

  const [text, setText] = useState('');
  const [nextId, setNextId] = useState(() => {
    const data = localStorage.getItem('todos');
    const items = data ? JSON.parse(data) : [];
    return Math.max(...items.map((t: any) => t.id || 0), 0) + 1;
  });

  const saveTodos = (newTodos: any[]) => {
    setTodos(newTodos);
    localStorage.setItem('todos', JSON.stringify(newTodos));
  };

  const addTodo = () => {
    if (!text.trim()) return;
    const newTodo = { id: nextId, text: text.trim(), done: false };
    saveTodos([...todos, newTodo]);
    setNextId(nextId + 1);
    setText('');
  };

  const deleteTodo = (id: number) => {
    saveTodos(todos.filter((t) => t.id !== id));
  };

  const toggleTodo = (id: number) => {
    saveTodos(
      todos.map((t) => (t.id === id ? { ...t, done: !t.done } : t))
    );
  };

  const editTodo = (id: number) => {
    const todo = todos.find((t) => t.id === id);
    if (!todo) return;
    const newText = prompt('Nhập nội dung mới:', todo.text);
    if (newText && newText.trim()) {
      saveTodos(todos.map((t) => (t.id === id ? { ...t, text: newText.trim() } : t)));
    }
  };

  const completedCount = todos.filter((t) => t.done).length;

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter') addTodo();
  };

  return (
    <div style={{ padding: '40px 20px', minHeight: '100vh', background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' }}>
      <Row justify="center">
        <Col xs={22} sm={20} md={16} lg={12} xl={10}>
          <Card
            style={{
              borderRadius: '12px',
              boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
            }}
          >
            <div style={{ textAlign: 'center', marginBottom: 30 }}>
              <h2 style={{ margin: '0 0 20px 0', fontSize: 28, fontWeight: 600 }}>✓ Todo List</h2>
              <Space>
                <Statistic
                  title="Hoàn thành"
                  value={completedCount}
                  suffix={`/ ${todos.length}`}
                  valueStyle={{ color: '#52c41a', fontSize: 20 }}
                />
              </Space>
            </div>

            <Space direction="vertical" style={{ width: '100%', gap: 16 }}>
              <div>
                <Input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  onPressEnter={handleKeyPress}
                  placeholder="Nhập công việc cần làm..."
                  size="large"
                  style={{ borderRadius: '6px' }}
                />
              </div>

              <Button
                type="primary"
                size="large"
                onClick={addTodo}
                icon={<PlusOutlined />}
                style={{ width: '100%', borderRadius: '6px' }}
              >
                Thêm công việc
              </Button>

              {todos.length === 0 ? (
                <Empty
                  description="Chưa có công việc nào"
                  style={{ margin: '30px 0' }}
                  image={Empty.PRESENTED_IMAGE_SIMPLE}
                />
              ) : (
                <List
                  dataSource={todos}
                  renderItem={(item) => (
                    <List.Item
                      style={{
                        padding: '12px 16px',
                        borderRadius: '6px',
                        background: item.done ? '#f6f8fb' : '#fafafa',
                        marginBottom: 8,
                        borderLeft: `4px solid ${item.done ? '#52c41a' : '#1890ff'}`,
                      }}
                    >
                      <div
                        onClick={() => toggleTodo(item.id)}
                        style={{
                          flex: 1,
                          cursor: 'pointer',
                          textDecoration: item.done ? 'line-through' : 'none',
                          color: item.done ? '#999' : 'inherit',
                          userSelect: 'none',
                          fontSize: 15,
                        }}
                      >
                        <CheckCircleOutlined
                          style={{
                            marginRight: 10,
                            color: item.done ? '#52c41a' : '#d9d9d9',
                            fontSize: 16,
                          }}
                        />
                        {item.text}
                      </div>
                      <Space size="small">
                        <Button
                          type="text"
                          size="small"
                          icon={<EditOutlined />}
                          onClick={() => editTodo(item.id)}
                          title="Sửa"
                        />
                        <Button
                          type="text"
                          size="small"
                          danger
                          icon={<DeleteOutlined />}
                          onClick={() => deleteTodo(item.id)}
                          title="Xóa"
                        />
                      </Space>
                    </List.Item>
                  )}
                />
              )}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
