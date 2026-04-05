import { useState } from 'react';
import Taro from '@tarojs/taro';
import './index.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!username || !password) {
      Taro.showToast({ title: '请输入用户名和密码', icon: 'none' });
      return;
    }

    setLoading(true);
    try {
      // 模拟登录，实际项目中应该调用后端API
      // 这里直接使用固定账号密码
      if (username === 'admin' && password === 'admin123') {
        const userInfo = {
          id: '1',
          username: 'admin',
          role: 'admin'
        };
        Taro.setStorageSync('userInfo', userInfo);
        Taro.showToast({ title: '登录成功', icon: 'success' });
        Taro.navigateTo({ url: '/pages/video-list/index' });
      } else if (username === 'user' && password === 'user123') {
        const userInfo = {
          id: '2',
          username: 'user',
          role: 'user'
        };
        Taro.setStorageSync('userInfo', userInfo);
        Taro.showToast({ title: '登录成功', icon: 'success' });
        Taro.navigateTo({ url: '/pages/video-list/index' });
      } else {
        Taro.showToast({ title: '用户名或密码错误', icon: 'none' });
      }
    } catch (error) {
      Taro.showToast({ title: '登录失败', icon: 'none' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-form">
        <h1 className="login-title">影视播放</h1>
        <div className="form-item">
          <input
            type="text"
            className="input"
            placeholder="用户名"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div className="form-item">
          <input
            type="password"
            className="input"
            placeholder="密码"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button
          className="btn login-btn"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? '登录中...' : '登录'}
        </button>
        <div className="login-tips">
          <p>测试账号：admin / admin123 (管理员)</p>
          <p>测试账号：user / user123 (普通用户)</p>
        </div>
      </div>
    </div>
  );
};

export default Login;