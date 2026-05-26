// pages/Resume/Resume.js
Page({
    data: {
        info: {}
    },
  
    onLoad() {
        this.get_mynote(); // 页面加载时获取数据
    },
  
    to_pub_myResume() {
        wx.navigateTo({
            url: '../edit_resume/edit_resume',
        });
    },
  
    get_mynote() {
        var that = this;
        wx.showLoading({
            title: '加载中..',
            mask: true
        });
        wx.cloud.callFunction({
            name: 'get_mynote',
            data: {},
            success(res) {
                wx.hideLoading();
                console.log('云函数返回的数据:', res);
                if (res.result && res.result.data && res.result.data.length > 0) {
                    that.setData({
                        info: res.result.data[0] // 更新页面数据
                    });
                } else {
                    console.error('没有获取到数据');
                }
            },
            fail(err) {
                wx.hideLoading();
                console.error('云函数调用失败:', err);
            }
        });
    },
  });
  