import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import axios from 'axios';
import './index.css';

interface VideoCategory {
  id: string;
  title: string;
  coverUrl: string;
  score: string;
  desc: string;
  episodeCount: number;
}

const VideoList = () => {
  const [loading, setLoading] = useState(true);
  const [categories, setCategories] = useState<VideoCategory[]>([]);
  const [searchText, setSearchText] = useState('');

  useEffect(() => {
    // 检查登录状态
    const userInfo = Taro.getStorageSync('userInfo');
    if (!userInfo) {
      Taro.navigateTo({ url: '/pages/login/index' });
      return;
    }

    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://10.1.2.183:3001/api/videos');
      setCategories(response.data);
    } catch (error) {
      console.error('获取视频列表失败:', error);
      Taro.showToast({ title: '获取视频列表失败', icon: 'none' });
    } finally {
      setLoading(false);
    }
  };

  const handleCardClick = (id: string) => {
    Taro.navigateTo({ url: `/pages/video-detail/index?id=${id}` });
  };

  const filteredCategories = categories.filter(v => v.title.includes(searchText));

  return (
    <div className="video-list-container">
      <div className="video-header">
        <h1 className="video-title">影视广场</h1>
        <div className="search-box">
          <input
            type="text"
            className="search-input"
            placeholder="搜索你想看的影视作品..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="loading">加载中...</div>
      ) : (
        <div className="video-grid">
          {filteredCategories.map(category => (
            <div
              key={category.id}
              className="video-card"
              onClick={() => handleCardClick(category.id)}
            >
              <div className="video-cover-wrapper">
                <img src={category.coverUrl} alt={category.title} className="video-cover" />
                <div className="video-score">{category.score}</div>
                <div className="video-episode-count">{category.episodeCount} 集</div>
                <div className="video-play-overlay">
                  <div className="play-icon">▶</div>
                </div>
              </div>
              <div className="video-info">
                <h3 className="video-card-title">{category.title}</h3>
                <p className="video-card-desc">{category.desc}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default VideoList;