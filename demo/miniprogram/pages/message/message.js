// message.js
const db = wx.cloud.database();

Page({
  data: {
    news: {}  // 初始化空对象
  },

  onLoad(options) {
    const newsid = options.newsid;  // 获取从上个页面传递的 newsid

    if (!newsid) {
      console.error('newsid 参数无效');
      return;
    }

    // 从云数据库中获取对应的新闻数据
    db.collection('data')  // 使用 'data' 集合
      .doc(newsid)  // 使用传递的 newsid 获取对应的数据
      .get()
      .then(res => {
        const data = res.data;

        // 格式化时间
        const date = new Date(data.time);
        data.time = this.formatDate(date);

        // 将获取的数据设置到页面数据中
        this.setData({
          news: data
        });
      })
      .catch(err => {
        console.error("获取新闻数据失败", err);
      });
  },

  formatDate(date) {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
  },
  goToWebsite() {
    const { author, avatar } = this.data.news; // 获取当前新闻的 author 和 avatar
    wx.navigateTo({
      url: `../message01/message01?author=${encodeURIComponent(author)}&avatar=${encodeURIComponent(avatar)}` // 使用 URL 参数传递数据
    });
  }
  

});
