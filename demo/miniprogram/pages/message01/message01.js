const db = wx.cloud.database();

Page({
  data: {
    InputBottom: 0,
    avatar: '',
    author: '',
    chatMessages: [
      {
        type: 'self',
        content: '您好，我对你发布的职位很感兴趣，可以把简历发给您吗？',
        time: ''
      },
      {
        type: 'other',
        content: '您好，可以加微信了解了解的',
        time: ''
      }
    ],
    inputContent: ''
  },

  onLoad(options) {
    const { author, avatar } = options;
    this.setData({
      author: decodeURIComponent(author),
      avatar: decodeURIComponent(avatar)
    });

    // 给已有消息生成正确的时间格式
    const updatedMessages = this.data.chatMessages.map(msg => ({
      ...msg,
      time: this.formatDate(new Date())  // 生成格式化时间
    }));

    this.setData({
      chatMessages: updatedMessages
    });
  },

  InputFocus(e) {
    this.setData({ InputBottom: e.detail.height });
  },

  InputBlur() {
    this.setData({ InputBottom: 0 });
  },

  onInputChange(e) {
    this.setData({ inputContent: e.detail.value });
  },

  sendMessage() {
    const content = this.data.inputContent.trim();
    if (!content) {
      wx.showToast({
        title: '消息不能为空',
        icon: 'none'
      });
      return;
    }

    const newMessage = {
      type: 'self',
      content,
      time: this.formatDate(new Date())  // 使用格式化时间
    };

    const updatedMessages = [...this.data.chatMessages, newMessage];
    this.setData({ chatMessages: updatedMessages, inputContent: '' });

    // 将消息上传到云数据库
    this.uploadToCloud(updatedMessages);
  },

  uploadToCloud(messages) {
    db.collection('chatMessages').add({
      data: {
        author: this.data.author,
        avatar: this.data.avatar,
        messages
      },
      success: () => {
        wx.showToast({
          title: '消息发送成功',
          icon: 'success'
        });
      },
      fail: err => {
        console.error('上传失败:', err);
        wx.showToast({
          title: '消息发送失败',
          icon: 'none'
        });
      }
    });
  },

  formatDate(date) {
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    return `${hours}:${minutes}`;  // 返回格式化后的时间，例如 "14:25"
  }
});
