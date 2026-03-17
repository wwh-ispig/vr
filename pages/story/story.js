const pointData = require('../../data/points');
const {
  normalizePointId,
  getProgress,
  canAccessPoint,
  completePoint
} = require('../../utils/progress');

Page({
  data: {
    pointId: '',
    point: null,
    storyIndex: 0,
    currentText: '',
    isFinished: false,
    progress: {
      completedIds: [],
      unlockedIds: [],
      currentPointId: 'p1',
      percent: 0
    }
  },

  onLoad(options) {
    const pointId = normalizePointId((options && (options.pointId || options.scene)) || '');
    this.loadPoint(pointId);
  },

  loadPoint(pointId) {
    const point = pointData.getPointById(pointId);

    if (!point || !canAccessPoint(pointId)) {
      wx.showToast({
        title: '请先完成前序点位',
        icon: 'none'
      });

      setTimeout(function() {
        wx.redirectTo({
          url: '/pages/map/map'
        });
      }, 300);
      return;
    }

    this.setData({
      pointId,
      point,
      storyIndex: 0,
      currentText: point.story[0] || '',
      isFinished: false,
      progress: getProgress()
    });
  },

  nextSentence() {
    const point = this.data.point;
    const storyIndex = this.data.storyIndex;

    if (!point) {
      return;
    }

    const nextIndex = storyIndex + 1;

    if (nextIndex < point.story.length) {
      this.setData({
        storyIndex: nextIndex,
        currentText: point.story[nextIndex]
      });
      return;
    }

    this.setData({
      isFinished: true
    });
  },

  finishPoint() {
    const pointId = this.data.pointId;
    const progress = completePoint(pointId);

    this.setData({
      progress
    });

    wx.showToast({
      title: '已完成本点位',
      icon: 'success'
    });

    setTimeout(function() {
      wx.redirectTo({
        url: '/pages/map/map'
      });
    }, 400);
  },

  goArPage() {
    if (!this.data.point) {
      return;
    }

    wx.navigateTo({
      url: '/pages/ar/ar?pointId=' + this.data.point.id
    });
  },

  goMap() {
    wx.redirectTo({
      url: '/pages/map/map'
    });
  }
});
