import { useState, useEffect } from 'react';
import Taro from '@tarojs/taro';
import axios from 'axios';
import './index.css';

interface Job {
  jobId: string;
  name: string | null;
  status: string;
  progress: number;
  currentEpisodeProgress: number;
  logs: string[];
  resultUrl: string | null;
  error: string | null;
  total: number;
  current: number;
  completed: number;
}

const Tools = () => {
  const [userInfo, setUserInfo] = useState<any>(null);
  const [url, setUrl] = useState('');
  const [folderName, setFolderName] = useState('');
  const [times, setTimes] = useState('1');
  const [loading, setLoading] = useState(false);
  const [jobs, setJobs] = useState<Job[]>([]);

  useEffect(() => {
    // 检查登录状态
    const storedUser = Taro.getStorageSync('userInfo');
    if (!storedUser) {
      Taro.navigateTo({ url: '/pages/login/index' });
      return;
    }
    setUserInfo(storedUser);

    // 只有admin可以访问
    if (storedUser.role !== 'admin') {
      Taro.showToast({ title: '权限不足', icon: 'none' });
      Taro.navigateTo({ url: '/pages/video-list/index' });
      return;
    }
  }, []);

  const handleDownload = async () => {
    if (!url) {
      Taro.showToast({ title: '请输入视频URL', icon: 'none' });
      return;
    }

    setLoading(true);
    try {
      const response = await axios.post('http://10.1.2.183:3001/api/scripts/video/download', {
        url,
        folderName,
        times
      });

      const jobId = response.data.jobId;
      Taro.showToast({ title: '任务已创建', icon: 'success' });
      // 清空表单
      setUrl('');
      setFolderName('');
      setTimes('1');
      // 轮询任务状态
      pollJobStatus(jobId);
    } catch (error) {
      console.error('创建下载任务失败:', error);
      Taro.showToast({ title: '创建任务失败', icon: 'none' });
    } finally {
      setLoading(false);
    }
  };

  const pollJobStatus = (jobId: string) => {
    const interval = setInterval(async () => {
      try {
        const response = await axios.get(`http://10.1.2.183:3001/api/scripts/jobs/${jobId}`);
        const job = response.data;
        
        setJobs(prev => {
          const existingIndex = prev.findIndex(j => j.jobId === jobId);
          if (existingIndex >= 0) {
            const newJobs = [...prev];
            newJobs[existingIndex] = job;
            return newJobs;
          } else {
            return [job, ...prev];
          }
        });

        // 如果任务完成，停止轮询
        if (job.status === 'success' || job.status === 'failed') {
          clearInterval(interval);
        }
      } catch (error) {
        console.error('获取任务状态失败:', error);
        clearInterval(interval);
      }
    }, 2000);
  };

  if (!userInfo || userInfo.role !== 'admin') {
    return null;
  }

  return (
    <div className="tools-container">
      <h1 className="tools-title">视频下载工具</h1>

      {/* 下载表单 */}
      <div className="download-form">
        <div className="form-item">
          <label>视频URL</label>
          <input
            type="text"
            className="input"
            placeholder="请输入视频URL"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
          />
        </div>
        <div className="form-item">
          <label>文件夹名称</label>
          <input
            type="text"
            className="input"
            placeholder="可选"
            value={folderName}
            onChange={(e) => setFolderName(e.target.value)}
          />
        </div>
        <div className="form-item">
          <label>下载次数</label>
          <input
            type="number"
            className="input"
            min="1"
            value={times}
            onChange={(e) => setTimes(e.target.value)}
          />
        </div>
        <button
          className="btn download-btn"
          onClick={handleDownload}
          disabled={loading}
        >
          {loading ? '创建任务中...' : '创建下载任务'}
        </button>
      </div>

      {/* 任务列表 */}
      <div className="job-list">
        <h2 className="job-title">下载任务</h2>
        {jobs.length === 0 ? (
          <div className="empty-jobs">暂无任务</div>
        ) : (
          <div className="jobs-container">
            {jobs.map(job => (
              <div key={job.jobId} className="job-item">
                <div className="job-header">
                  <h3 className="job-name">{job.name || job.jobId}</h3>
                  <span className={`job-status ${job.status}`}>
                    {job.status === 'idle' && '等待中'}
                    {job.status === 'running' && '下载中'}
                    {job.status === 'success' && '成功'}
                    {job.status === 'failed' && '失败'}
                  </span>
                </div>
                <div className="job-progress">
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${job.progress}%` }}
                    />
                  </div>
                  <span className="progress-text">{job.progress}%</span>
                </div>
                {job.status === 'success' && job.resultUrl && (
                  <div className="job-result">
                    <a href={`http://10.1.2.183:3001${job.resultUrl}`} target="_blank" rel="noopener noreferrer">
                      查看结果
                    </a>
                  </div>
                )}
                {job.error && (
                  <div className="job-error">{job.error}</div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Tools;