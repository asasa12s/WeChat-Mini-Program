const STORAGE_KEY = "asasa_habit_data";

Page({
  resetGoals() {
    wx.setStorageSync(STORAGE_KEY, { study: 0, water: 0, steps: 0, sleep: 0 });
    wx.showToast({ title: "Goals Reset", icon: "success" });
  },
  completeAll() {
    wx.setStorageSync(STORAGE_KEY, { study: 10, water: 10, steps: 10, sleep: 10 });
    wx.showToast({ title: "All Complete!", icon: "success" });
  },
  halfGoals() {
    wx.setStorageSync(STORAGE_KEY, { study: 5, water: 5, steps: 5, sleep: 5 });
    wx.showToast({ title: "Set to Half", icon: "success" });
  }
});