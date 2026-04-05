import { useState, useEffect } from 'react';
import Taro, { useDidShow } from '@tarojs/taro';
import './app.css';

function App(props: { children?: React.ReactNode }) {
  const [userInfo, setUserInfo] = useState<any>(null);

  useEffect(() => {
    // 检查本地存储的用户信息
    const storedUser = Taro.getStorageSync('userInfo');
    if (storedUser) {
      setUserInfo(storedUser);
    }
  }, []);

  useDidShow(() => {
    // 每次页面显示时检查用户登录状态
    const storedUser = Taro.getStorageSync('userInfo');
    if (storedUser) {
      setUserInfo(storedUser);
    }
  });

  return (
    <>
      {props.children}
    </>
  );
}

export default App;