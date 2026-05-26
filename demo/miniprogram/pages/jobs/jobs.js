const db = wx.cloud.database();
Page({
  data: {
    newsList: [],  // 初始为一个空数组，后续从数据库加载
  },

  onLoad: function () {
    this.loadNewsData();
  },

  loadNewsData: function () {
    db.collection('data').get({
      success: res => {
        // 将数据加载到 newsList
        this.setData({
          newsList: res.data,
        });
      },
      fail: err => {
        console.error('获取职位数据失败', err);
      }
    });
  },

  // 点击事件处理函数，跳转到新闻详情页面
  gotoNews: function (e) {
    var news = e.currentTarget.dataset.news;
    if (!news || !news._id) {
      console.error('news 对象无效或 _id 不存在:', news);
      return;
    }
    wx.navigateTo({
      url: '../message/message?newsid=' + news._id // 传递新闻的 _id 到 message 页面
    });
  }
});
