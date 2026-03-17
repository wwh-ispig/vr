const pointData = require('../../data/points');
const { getProgress, canAccessPoint } = require('../../utils/progress');

Page({
  data: {
    points: [],
    progress: {
      completedIds: [],
      unlockedIds: [],
      currentPointId: 'p1',
      percent: 0
    }
  },

  onShow() {
    this.loadMapData();
  },

  loadMapData() {
    const progress = getProgress();
    const points = pointData.points.map(function(item) {
      let status = 'locked';

      if (progress.completedIds.indexOf(item.id) > -1) {
        status = 'done';
      } else if (progress.unlockedIds.indexOf(item.id) > -1) {
        status = 'current';
      }

      return Object.assign({}, item, {
        status
      });
    });

    this.setData({
      points,
      progress
    });
  },

  openPoint(event) {
    const pointId = event.currentTarget.dataset.id;

    if (!canAccessPoint(pointId)) {
      wx.showToast({
        title: '请先完成前序点位',
        icon: 'none'
      });
      return;
    }

    wx.navigateTo({
      url: '/pages/story/story?pointId=' + pointId
    });
  },

  goHome() {
    wx.navigateTo({
      url: '/pages/index/index'
    });
  }
});
