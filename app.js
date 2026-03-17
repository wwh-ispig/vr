const { normalizePointId } = require('./utils/progress');

App({
  globalData: {
    entryPointId: ''
  },

  onLaunch(options) {
    this.captureEntryPoint(options);
  },

  onShow(options) {
    this.captureEntryPoint(options);
  },

  captureEntryPoint(options) {
    const query = (options && options.query) || {};
    const rawValue = query.pointId || query.scene || '';

    if (!rawValue) {
      return;
    }

    let decodedValue = rawValue;

    try {
      decodedValue = decodeURIComponent(rawValue);
    } catch (error) {
      decodedValue = rawValue;
    }

    const pointId = normalizePointId(decodedValue);

    if (pointId) {
      this.globalData.entryPointId = pointId;
    }
  }
});
