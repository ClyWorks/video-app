import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import axios from 'axios';
import './index.css';

interface Episode {
  id: string;
  title: string;
  url: string;
  duration: string;
}

interface VideoDetail {
  id: string;
  title: string;
  desc: string;
  coverUrl: string;
  score: string;
  episodes: Episode[];
}

const VideoDetail = () => {
  const [loading, setLoading] = useState(true);
  const [videoDetail, setVideoDetail] = useState<VideoDetail | null>(null);
  const [selectedEpisode, setSelectedEpisode] = useState<Episode | null>(null);
  const [id, setId] = useState('');

  useEffect(() => {
    // 获取页面参数
    const pages = Taro.getCurrentPages();
    const currentPage = pages[pages.length - 1];
    const params = currentPage?.options;
    if (params?.id) {
      setId(params.id);
    }

    // 检查登录状态
    const userInfo = Taro.getStorageSync('userInfo');
    if (!userInfo) {
      Taro.navigateTo({ url: '/pages/login/index' });
      return;
    }
  }, []);

  useEffect(() => {
    if (id) {
      fetchVideoDetail();
    }
  }, [id]);

  const fetchVideoDetail = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`http://10.1.2.183:3001/api/videos/${id}`);
      setVideoDetail(response.data);
      // 默认选择第一集
      if (response.data.episodes && response.data.episodes.length > 0) {
        setSelectedEpisode(response.data.episodes[0]);
        // 记录观看历史
        recordWatchHistory(response.data, response.data.episodes[0]);
      }
    } catch (error) {
      console.error('获取视频详情失败:', error);
      Taro.showToast({ title: '获取视频详情失败', icon: 'none' });
    } finally {
      setLoading(false);
    }
  };

  const recordWatchHistory = (video: VideoDetail, episode: Episode) => {
    // 从本地存储获取历史记录
    const history = Taro.getStorageSync('watchHistory') || [];
    // 移除已存在的相同视频记录
    const filteredHistory = history.filter((item: any) => item.videoId !== video.id);
    // 添加新记录到开头
    const newHistory = [
      {
        videoId: video.id,
        videoTitle: video.title,
        episodeId: episode.id,
        episodeTitle: episode.title,
        coverUrl: video.coverUrl,
        timestamp: new Date().getTime()
      },
      ...filteredHistory
    ];
    // 只保留最近20条记录
    if (newHistory.length > 20) {
      newHistory.splice(20);
    }
    // 保存到本地存储
    Taro.setStorageSync('watchHistory', newHistory);
  };

  const handleEpisodeClick = (episode: Episode) => {
    setSelectedEpisode(episode);
    // 记录观看历史
    if (videoDetail) {
      recordWatchHistory(videoDetail, episode);
    }
  };

  if (loading) {
    return <div className="loading">加载中...</div>;
  }

  if (!videoDetail) {
    return <div className="error">视频不存在</div>;
  }

  return (
    <div className="video-detail-container">
      {/* 视频播放器 */}
      <div className="video-player">
        {selectedEpisode && (
          <video
            src={`http://10.1.2.183:3001${selectedEpisode.url}`}
            controls
            className="video"
            autoPlay
          />
        )}
      </div>

      {/* 视频信息 */}
      <div className="video-info">
        <h1 className="video-title">{videoDetail.title}</h1>
        <div className="video-meta">
          <span className="video-score">评分: {videoDetail.score}</span>
          <span className="video-desc">{videoDetail.desc}</span>
        </div>
      </div>

      {/* 剧集列表 */}
      <div className="episode-list">
        <h2 className="episode-title">剧集列表</h2>
        <div className="episode-grid">
          {videoDetail.episodes.map(episode => (
            <div
              key={episode.id}
              className={`episode-item ${selectedEpisode?.id === episode.id ? 'active' : ''}`}
              onClick={() => handleEpisodeClick(episode)}
            >
              {episode.title}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default VideoDetail;