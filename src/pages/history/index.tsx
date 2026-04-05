import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import './index.css';

interface WatchHistory {
  videoId: string;
  videoTitle: string;
  episodeId: string;
  episodeTitle: string;
  coverUrl: string;
  timestamp: number;
}

const History = () => {
  const [history, setHistory] = useState<WatchHistory[]>([]);

  useEffect(() => {
    // 检查登录状态
    const userInfo = Taro.getStorageSync('userInfo');
    if (!userInfo) {
      Taro.navigateTo({ url: '/pages/login/index' });
      return;
    }

    // 获取观看历史
    const watchHistory = Taro.getStorageSync('watchHistory') || [];
    setHistory(watchHistory);
  }, []);

  const handleItemClick = (videoId: string) => {
    Taro.navigateTo({ url: `/pages/video-detail/index?id=${videoId}` });
  };

  const clearHistory = () => {
    Taro.showModal({
      title: '确认清除',
      content: '确定要清除所有观看历史吗？',
      success: (res) => {
        if (res.confirm) {
          Taro.removeStorageSync('watchHistory');
          setHistory([]);
          Taro.showToast({ title: '历史记录已清除', icon: 'success' });
        }
      }
    });
  };

  const formatTime = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('zh-CN');
  };

  return (
    <div className="history-container">
      <div className="history-header">
        <h1 className="history-title">观看历史</h1>
        {history.length > 0 && (
          <button className="clear-btn" onClick={clearHistory}>
            清除历史
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="empty-history">
          <p>暂无观看历史</p>
        </div>
      ) : (
        <div className="history-list">
          {history.map((item, index) => (
            <div key={index} className="history-item" onClick={() => handleItemClick(item.videoId)}>
              <div className="history-cover">
                <img src={item.coverUrl} alt={item.videoTitle} />
              </div>
              <div className="history-info">
                <h3 className="history-video-title">{item.videoTitle}</h3>
                <p className="history-episode-title">{item.episodeTitle}</p>
                <p className="history-time">{formatTime(item.timestamp)}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default History;