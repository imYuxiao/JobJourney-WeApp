// pages/template/user/user02/user02.js
const tmp = ''
Page({

  /**
   * 页面的初始数据
   */
  data: {
    iconList: [{
      icon: 'list',
      color: 'blue',
      badge: 0,
      name: '在线简历',
      bindtap:'to_ResumeOnline'
    }, {
      icon: 'likefill',
      color: 'red',
      badge: 0,
      name: '求职意向',
      bindtap: "to_intention"
    }, {
      icon: 'formfill',
      color: 'purple',
      badge: 0,
      name: '通知与提醒',
      bindtap: "showResource"
    }, {
      icon: 'shopfill',
      color: 'green',
      badge: 0,
      name: '账号与安全',
      bindtap: "bindPoint"
    },
    {
        icon: 'add',
        color: 'yellow',
        badge: 0,
        name: '我要招聘',
        bindtap: "postNews"
    }],
    iconOtherList: [{
      icon: 'location',
      color: 'blue',
      badge: 0,
      name: '隐私政策',
      bindtap: "goToPrivacyPolicy" 
    }, {
      icon: 'mark',
      color: 'blue',
      badge: 0,
      name: '意见反馈',
      bindtap: "FEEDBACK"
    }],
    check:false,
    info:{},
    profile:''
  },
  FEEDBACK(){
    wx.navigateTo({
      url: '../backfeed/backfeed',
    })
  },
  bindPoint(){
    wx.navigateTo({
      url: '../account/account',
    })
  },
  postNews(){
    wx.navigateTo({
      url: '../addnews/addnews',
    })
  },
  showResource(){
    wx.navigateTo({
      url: '../note/note',
    })
  },
  to_intention(){
    wx.navigateTo({
      url: '../intention/intention',
    })
  },
  to_ResumeOnline(){
    if(this.data.check){
      wx.navigateTo({
        url: '../Resume/Resume',
      })
    }
    else{
      wx.navigateTo({
        url: '../pub_resume/pub_resume',
      })
    }
    
  },
  //换头像
  choose() {
    var that = this;
    wx.showLoading({
      title: '处理中...',
      mask: true
    });
    wx.chooseMedia({
      count: 1,
      mediaType: ['image'],
      sourceType: ['album', 'camera'],
      camera: 'back',
      success(res) {
        console.log(res.tempFiles[0].tempFilePath);
        var user = wx.getStorageSync('user');
        user.profile = res.tempFiles[0].tempFilePath;
        
        let cloudPath = "userProfileImages/" + new Date().getTime() + ".jpg"; // 添加文件格式
  
        wx.cloud.uploadFile({
          cloudPath,
          filePath: res.tempFiles[0].tempFilePath,
          success: (res2) => {
            wx.hideLoading();
            wx.cloud.callFunction({
              name: 'updateProfile',
              data: {
                Cloudid: res2.fileID,
                User_name: user.User_name,
              },
              success: (r) => {
                wx.setStorageSync('user', { ...user, profile: res2.fileID });  // 更新用户信息
                console.log('头像更新成功', r);
                that.onShow();
              },
              fail: (error) => {
                console.error('更新头像失败', error);
                wx.showToast({
                  title: '头像更新失败',
                  icon: 'none',
                });
              },
              complete: () => {
                wx.hideLoading();
              }
            });
          },
          fail: (error) => {
            wx.hideLoading();
            wx.showToast({
              title: '上传失败',
              icon: 'none',
            });
            console.error('上传失败', error);
          }
        });
      },
      fail() {
        wx.hideLoading();
        wx.showToast({
          title: '取消选择',
          icon: 'none',
        });
      }
    });
  },
  
  goToPrivacyPolicy(){
    wx.navigateTo({
      url:'/pages/privacy/privacy',
    })
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    
  },

  /**
   * 生命周期函数--监听页面初次渲染完成
   */
  onReady() {

  },
  get_mynote(){
    var that = this
    wx.showLoading({
      title: '加载中..',
      mask:true
    })
    wx.cloud.callFunction({
        name:'get_mynote',
        data:{
            
        },success(res){
            wx.hideLoading()
            console.log(res)
            if(res.result.data.length!=0){
              that.setData({
                info:res.result.data[0],
                check:true
            })
            }
           
        },fail(err){
            console.log(err)
        }
    })
},
  /**
   * 生命周期函数--监听页面显示
   */
  onShow() {
    this.get_mynote()
    
    this.setData({
      profile:wx.getStorageSync('user').profile
    })
  },

  /**
   * 生命周期函数--监听页面隐藏
   */
  onHide() {

  },

  /**
   * 生命周期函数--监听页面卸载
   */
  onUnload() {

  },

  /**
   * 页面相关事件处理函数--监听用户下拉动作
   */
  onPullDownRefresh() {

  },

  /**
   * 页面上拉触底事件的处理函数
   */
  onReachBottom() {

  },

  /**
   * 用户点击右上角分享
   */
  onShareAppMessage() {

  }
})