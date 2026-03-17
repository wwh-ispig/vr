const pointData = require('../../data/points');
const {
  getProgress,
  resetProgress,
  canAccessPoint,
  getNextAvailablePointId
} = require('../../utils/progress');

Page({
  data: {
    progress: {
      completedIds: [],
      unlockedIds: [],
      currentPointId: 'p1',
      percent: 0
    },
    currentPointTitle: ''
  },

  onShow() {
    this.refreshPage();
    this.handleScanEntry();
  },

  refreshPage() {
    const progress = getProgress();
    const currentPoint = pointData.getPointById(progress.currentPointId) || pointData.points[0];

    this.setData({
      progress,
      currentPointTitle: currentPoint ? currentPoint.shortTitle : ''
    });
  },

  handleScanEntry() {
    const app = getApp();
    const pointId = app.globalData.entryPointId;

    if (!pointId) {
      return;
    }

    app.globalData.entryPointId = '';

    if (canAccessPoint(pointId)) {
      wx.navigateTo({
        url: '/pages/story/story?pointId=' + pointId
      });
      return;
    }

    wx.showToast({
      title: '请先完成前序点位',
      icon: 'none'
    });

    setTimeout(function() {
      wx.navigateTo({
        url: '/pages/map/map'
      });
    }, 300);
  },

  goStart() {
    const pointId = getNextAvailablePointId();

    wx.navigateTo({
      url: '/pages/story/story?pointId=' + pointId
    });
  },

  goMap() {
    wx.navigateTo({
      url: '/pages/map/map'
    });
  },

  resetLocalProgress() {
    const progress = resetProgress();
    const currentPoint = pointData.getPointById(progress.currentPointId) || pointData.points[0];

    this.setData({
      progress,
      currentPointTitle: currentPoint ? currentPoint.shortTitle : ''
    });

    wx.showToast({
      title: '进度已重置',
      icon: 'none'
    });
  }
});
