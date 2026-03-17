const pointData = require('../data/points');

const STORAGE_KEY = 'block-guide-progress';

function isValidPointId(pointId) {
  return !!pointData.getPointById(pointId);
}

function normalizePointId(input) {
  if (input === undefined || input === null) {
    return '';
  }

  let value = String(input).trim();

  if (!value) {
    return '';
  }

  if (value.indexOf('&') > -1 && value.indexOf('pointId=') > -1) {
    const pointIdMatch = value.match(/pointId=([^&]+)/);
    if (pointIdMatch && pointIdMatch[1]) {
      value = pointIdMatch[1];
    }
  } else if (value.indexOf('pointId=') === 0) {
    value = value.replace('pointId=', '');
  } else if (value.indexOf('=') > -1) {
    const parts = value.split('=');
    value = parts[parts.length - 1];
  }

  value = value.toLowerCase();

  if (/^\d+$/.test(value)) {
    value = 'p' + value;
  }

  if (value.indexOf('point') === 0) {
    value = value.replace('point', 'p');
  }

  if (isValidPointId(value)) {
    return value;
  }

  return '';
}

function calcPercent(completedCount) {
  const total = pointData.points.length || 1;
  return Math.round((completedCount / total) * 100);
}

function getDefaultProgress() {
  const firstPointId = pointData.points[0].id;

  return {
    completedIds: [],
    unlockedIds: [firstPointId],
    currentPointId: firstPointId,
    percent: 0
  };
}

function saveProgress(progress) {
  wx.setStorageSync(STORAGE_KEY, progress);
  return progress;
}

function sanitizeProgress(progress) {
  const base = getDefaultProgress();
  const raw = progress || {};
  const completedIds = Array.isArray(raw.completedIds) ? raw.completedIds : [];
  const unlockedIds = Array.isArray(raw.unlockedIds) ? raw.unlockedIds : [];

  const safeCompletedIds = completedIds.filter(function(item, index) {
    return isValidPointId(item) && completedIds.indexOf(item) === index;
  });

  const safeUnlockedIds = unlockedIds.filter(function(item, index) {
    return isValidPointId(item) && unlockedIds.indexOf(item) === index;
  });

  if (safeUnlockedIds.indexOf(base.currentPointId) === -1) {
    safeUnlockedIds.unshift(base.currentPointId);
  }

  const currentPointId = isValidPointId(raw.currentPointId) ? raw.currentPointId : safeUnlockedIds[0];

  return {
    completedIds: safeCompletedIds,
    unlockedIds: safeUnlockedIds,
    currentPointId: currentPointId || base.currentPointId,
    percent: calcPercent(safeCompletedIds.length)
  };
}

function getProgress() {
  const stored = wx.getStorageSync(STORAGE_KEY);

  if (!stored) {
    return saveProgress(getDefaultProgress());
  }

  const nextProgress = sanitizeProgress(stored);
  saveProgress(nextProgress);
  return nextProgress;
}

function canAccessPoint(pointId) {
  const normalizedId = normalizePointId(pointId);
  const progress = getProgress();

  return progress.unlockedIds.indexOf(normalizedId) > -1 || progress.completedIds.indexOf(normalizedId) > -1;
}

function getNextAvailablePointId() {
  const progress = getProgress();

  if (progress.currentPointId && canAccessPoint(progress.currentPointId)) {
    return progress.currentPointId;
  }

  return progress.unlockedIds[0] || pointData.points[0].id;
}

function completePoint(pointId) {
  const normalizedId = normalizePointId(pointId);
  const progress = getProgress();
  const point = pointData.getPointById(normalizedId);

  if (!point) {
    return progress;
  }

  if (progress.completedIds.indexOf(normalizedId) === -1) {
    progress.completedIds.push(normalizedId);
  }

  if (progress.unlockedIds.indexOf(normalizedId) === -1) {
    progress.unlockedIds.push(normalizedId);
  }

  if (point.nextId && isValidPointId(point.nextId) && progress.unlockedIds.indexOf(point.nextId) === -1) {
    progress.unlockedIds.push(point.nextId);
  }

  progress.currentPointId = point.nextId && isValidPointId(point.nextId) ? point.nextId : normalizedId;
  progress.percent = calcPercent(progress.completedIds.length);

  return saveProgress(progress);
}

function resetProgress() {
  return saveProgress(getDefaultProgress());
}

module.exports = {
  STORAGE_KEY,
  normalizePointId,
  getProgress,
  saveProgress,
  resetProgress,
  completePoint,
  canAccessPoint,
  getNextAvailablePointId
};
