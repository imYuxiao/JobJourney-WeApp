const db = wx.cloud.database();

Page({
  data: {
    messageList: [], // 存储消息列表
  },

  // 页面加载时执行
  onLoad() {
    this.fetchMessages();
  },

  // 页面显示时触发（每次进入页面都会触发）
  onShow() {
    this.fetchMessages(); // 刷新消息列表
  },

  async fetchMessages() {
    try {
      const res = await db.collection('chatMessages').get();

      const messages = res.data.map(item => {
        const lastMessage =
          item.messages && item.messages.length ?
          item.messages[item.messages.length - 1].content :
          '';
        const lastTime =
          item.messages && item.messages.length ?
          item.messages[item.messages.length - 1].time :
          '';
        return {
          _id: item._id, // 消息的唯一标识
          title: item.author, // 聊天的作者名称
          content: lastMessage, // 最后一条消息内容
          avatar: item.avatar, // 聊天头像
          time: lastTime, // 最后一条消息的时间
          fullData: item, // 保存完整的数据
        };
      });

      this.setData({
        messageList: messages,
      });
    } catch (err) {
      console.error('获取消息失败:', err);
      wx.showToast({
        title: '加载消息失败',
        icon: 'none',
      });
    }
  },
  navigateToChat(e) {
    const chatData = e.currentTarget.dataset.chat;
    
    // 在这里打印 chatData，查看是否有 _id
    console.log('chatData:', chatData);
  
    if (!chatData || !chatData._id) {
      console.error('chatData._id is undefined');
      return;
    }
  
    // 跳转到 message03 页面，并传递 _id
    wx.navigateTo({
      url: `/pages/message03/message03?id=${chatData._id}`,
    });
  }
  
});