const STORAGE_KEY = "asasa_habit_data";

Page({
  data: { study: 0, water: 0, steps: 0, sleep: 0 },

  onShow() {
    const saved = wx.getStorageSync(STORAGE_KEY) || { study: 0, water: 0, steps: 0, sleep: 0 };
    this.setData(saved);
  },

  save(patch) {
    wx.setStorageSync(STORAGE_KEY, {
      study: this.data.study, water: this.data.water,
      steps: this.data.steps, sleep: this.data.sleep, ...patch
    });
  },

  onSlider1(e) { this.setData({ study: e.detail.value }); this.save({ study: e.detail.value }); },
  onSlider2(e) { this.setData({ water: e.detail.value }); this.save({ water: e.detail.value }); },
  onSlider3(e) { this.setData({ steps: e.detail.value }); this.save({ steps: e.detail.value }); },
  onSlider4(e) { this.setData({ sleep: e.detail.value }); this.save({ sleep: e.detail.value }); }
});