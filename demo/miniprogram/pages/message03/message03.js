const db = wx.cloud.database();

Page({
  data: {
    chatMessages: [],
    avatar: '',
    author: '',
  },

  onLoad(options) {
    const { id } = options; // 获取传递过来的 _id
    console.log('Received _id:', options.id);

    // 检查 id 是否有效
    if (!id) {
      console.error('No id provided');
      wx.showToast({
        title: '缺少聊天记录 ID',
        icon: 'none',
      });
      return;
    }

    // 根据 _id 查询消息
    this.fetchMessages(id);
  },

  // 根据 _id 查询聊天记录
  async fetchMessages(id) {
    try {
      const res = await db.collection('chatMessages').doc(id).get(); // 获取指定 _id 的聊天记录
  
      const chatData = res.data; // 获取返回的数据
      const updatedMessages = chatData.messages.map(msg => {
        // 确保 msg.time 是有效的，并转换为 Date 对象
        let time = msg.time;
        
        // 如果 time 是字符串，尝试将其转换为 Date 对象
        if (typeof time === 'string') {
          time = new Date(time);  // 尝试解析字符串为日期
        }

        // 如果解析失败，使用当前时间
        if (isNaN(time)) {
          time = new Date();
        }

        return {
          ...msg,
          time: this.formatDate(time), // 格式化消息时间
        };
      });
  
      this.setData({
        chatMessages: updatedMessages,
        avatar: chatData.avatar,
        author: chatData.author,
      });
    } catch (err) {
      console.error('获取聊天记录失败:', err);
      wx.showToast({
        title: '加载消息失败',
        icon: 'none',
      });
    }
  },

  // 时间格式化
  formatDate(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;
  }
});
