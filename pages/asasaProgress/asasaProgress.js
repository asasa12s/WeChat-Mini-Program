const STORAGE_KEY = "asasa_habit_data";

Page({
  data: { p1: 0, p2: 0, p3: 0, p4: 0 },

  onShow() { this.calculateProgress(); },
  onPullDownRefresh() {
    this.calculateProgress();
    wx.showToast({ title: 'Refreshed!', icon: 'none' });
    wx.stopPullDownRefresh();
  },

  calculateProgress() {
    const saved = wx.getStorageSync(STORAGE_KEY) || { study: 0, water: 0, steps: 0, sleep: 0 };
    this.setData({
      p1: Math.round((saved.study / 10) * 100),
      p2: Math.round((saved.water / 10) * 100),
      p3: Math.round((saved.steps / 10) * 100),
      p4: Math.round((saved.sleep / 10) * 100)
    });
  }
});