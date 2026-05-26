// pages/postings/postings.js
const app = getApp();
const db = wx.cloud.database();

Page({
  data: {
    tabList: [
      { id: 0, name: '会计' },
      { id: 1, name: '审计' },
      { id: 2, name: '税务' },
      { id: 3, name: '出纳' },
    ],
    newsList0: [],
    newsList1: [],
    newsList2: [],
    newsList3: [],
    currentNewsList: [],
    TabCur: 0,
  },

  onLoad(options) {
    db.collection('newsList0')
      .get()
      .then(res => {
        this.setData({ newsList0: res.data, currentNewsList: res.data });
      });

    db.collection('newsList1')
      .get()
      .then(res => {
        this.setData({ newsList1: res.data });
      });

    // 其他数据库操作类似
  },

  tabSelect(e) {
    const id = e.target.dataset.id;
    this.setData({
      TabCur: id,
      currentNewsList: this.data[`newsList${id}`],
    });
  },

  gotoNews(e) {
    const news = e.currentTarget.dataset.news;
    wx.navigateTo({
      url: `../jobs/jobs`
    });
  },
});
