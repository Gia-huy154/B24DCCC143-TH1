import { useState } from 'react';
import { Input, Button, Typography, Card, Row, Col, Progress, Space, Statistic } from 'antd';
import { CheckCircleOutlined, CloseCircleOutlined } from '@ant-design/icons';

const { Text, Title } = Typography;

export default function GuessNumber() {
  const [randomNumber] = useState(
    Math.floor(Math.random() * 100) + 1
  );
  const [guess, setGuess] = useState('');
  const [message, setMessage] = useState('Hãy đoán một số từ 1 đến 100');
  const [count, setCount] = useState(0);
  const [isWin, setIsWin] = useState(false);

  const handleGuess = () => {
    if (count >= 10 || isWin) return;

    const num = Number(guess);
    if (!num || num < 1 || num > 100) {
      setMessage('⚠️ Vui lòng nhập số từ 1 đến 100');
      return;
    }

    const newCount = count + 1;
    setCount(newCount);

    if (num < randomNumber) {
      setMessage('📉 Số bạn đoán quá thấp! Hãy thử lại.');
    } else if (num > randomNumber) {
      setMessage('📈 Số bạn đoán quá cao! Hãy thử lại.');
    } else {
      setMessage('🎉 Chúc mừng! Bạn đã đoán đúng!');
      setIsWin(true);
      return;
    }

    if (newCount === 10) {
      setMessage(`❌ Bạn đã hết lượt! Số đúng là ${randomNumber}`);
    }

    setGuess('');
  };

  const handleKeyPress = (e: any) => {
    if (e.key === 'Enter') handleGuess();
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
            <Title level={2} style={{ textAlign: 'center', marginBottom: 30 }}>
              🎮 Trò Chơi Đoán Số
            </Title>

            <Space direction="vertical" style={{ width: '100%', gap: 20 }}>
              <div style={{
                padding: '20px',
                background: '#f0f2f5',
                borderRadius: '8px',
                textAlign: 'center',
              }}>
                <Text strong style={{ fontSize: 16, color: '#1890ff' }}>
                  {message}
                </Text>
              </div>

              <div>
                <Text style={{ display: 'block', marginBottom: 8 }}>Nhập số từ 1 đến 100:</Text>
                <Input
                  type="number"
                  value={guess}
                  onChange={(e) => setGuess(e.target.value)}
                  onPressEnter={handleKeyPress}
                  placeholder="Ví dụ: 50"
                  size="large"
                  disabled={isWin || count >= 10}
                  style={{ borderRadius: '6px' }}
                />
              </div>

              <Button
                type="primary"
                size="large"
                onClick={handleGuess}
                disabled={isWin || count >= 10}
                style={{ width: '100%', borderRadius: '6px' }}
              >
                {isWin ? '✓ Đã Thắng' : count >= 10 ? '✗ Kết Thúc' : 'Đoán'}
              </Button>

              <Progress
                percent={(count / 10) * 100}
                status={isWin ? 'success' : count >= 10 ? 'exception' : 'active'}
                format={() => `${count}/10 lượt`}
              />

              {count > 0 && (
                <div style={{ padding: '15px', background: '#f6f8fb', borderRadius: '8px' }}>
                  <Statistic
                    title="Lượt đoán còn lại"
                    value={10 - count}
                    suffix="/ 10"
                    prefix={count >= 10 ? <CloseCircleOutlined style={{ color: '#ff4d4f' }} /> : <CheckCircleOutlined style={{ color: '#52c41a' }} />}
                  />
                </div>
              )}
            </Space>
          </Card>
        </Col>
      </Row>
    </div>
  );
}
