const STORAGE_KEY = 'asasa_tasks';

Page({
  data: { userName: "Guest", newItem: "", todoList: [] },

  onShow() {
    //Fetch the real username from the sign-in page!
    const user = wx.getStorageSync('current_user');
    if (user) this.setData({ userName: user.username });

    const savedTasks = wx.getStorageSync(STORAGE_KEY);
    if (savedTasks) this.setData({ todoList: savedTasks });
  },

  onInput(e) { this.setData({ newItem: e.detail.value }); },

  addItem() {
    const text = this.data.newItem.trim();
    if (!text) return;
    const newList = [{ id: Date.now(), text: text, done: false }, ...this.data.todoList];
    this.setData({ todoList: newList, newItem: "" });
    wx.setStorageSync(STORAGE_KEY, newList);
    wx.vibrateShort({ type: "light" });
  },

  toggleDone(e) {
    const list = this.data.todoList;
    const index = e.currentTarget.dataset.index;
    list[index].done = !list[index].done;
    this.setData({ todoList: list });
    wx.setStorageSync(STORAGE_KEY, list);
  },

  removeItem(e) {
    const index = e.currentTarget.dataset.index;
    const newList = this.data.todoList.filter((_, i) => i !== index);
    this.setData({ todoList: newList });
    wx.setStorageSync(STORAGE_KEY, newList);
  }
});