const app = getApp();
const db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        swiperList: [],
        StatusBar: app.globalData.StatusBar,
        CustomBar: app.globalData.CustomBar,
        iconList: [],
        gridCol: 5,
        skin: false,
        auth: app.globalData.type
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        db.collection('swiperList')
            .orderBy('price', 'asc')
            .get().then(res => {
                console.log(res.data)
                this.setData({
                    swiperList: res.data
                })
            })

        db.collection('appbox')
            .orderBy('order', 'asc')
            .get().then(res => {
                console.log(res)
                this.setData({
                    iconList: res.data
                })
            })
    },

    enterApplication: function (event) {
        console.log(event)
        var item = event.currentTarget.dataset
        console.log('当前用户类型:', this.data.type);
        console.log('当前项的 auth:', item.auth);
        var url = '../' + item.page + '/' + item.page
        if (item.lock) {
            // 检查当前用户类型是否在 item.auth 中
            if (item.page === 'login' || item.auth && item.auth.includes(this.data.auth)) {
                wx.navigateTo({
                    url: url,
                });
            } else {
                wx.showToast({
                    title: '当前为游客模式，请登录后重试',
                    icon: 'none',
                });
            }
        } else {
            wx.showToast({
                title: '开发中..',
            })
        }
        //console.log(url)
    },

    /**
     * 生命周期函数--监听页面初次渲染完成
     */
    onReady: function () {

    },

    /**
     * 生命周期函数--监听页面显示
     */
    onShow: function () {
        const app = getApp();
        this.setData({
            auth: app.globalData.auth // 确保类型从全局获取
        });
    }
})