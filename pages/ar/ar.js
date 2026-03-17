const pointData = require('../../data/points');
const { normalizePointId } = require('../../utils/progress');

Page({
  data: {
    point: null
  },

  onLoad(options) {
    const pointId = normalizePointId((options && options.pointId) || '');
    const point = pointData.getPointById(pointId);

    this.setData({
      point: point || null
    });
  },

  backToMap() {
    wx.redirectTo({
      url: '/pages/map/map'
    });
  }
});
