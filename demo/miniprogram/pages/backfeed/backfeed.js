// pages/backfeed/backfeed.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        input1:''
    },
//将输入的值更新到页面的 data 中，将 input1 的值设置为用户输入的内容。这样，input1 就保存了用户输入的信息。
        input(e){
            this.setData({
                input1:e.detail.value
            })
        },

    pub(){
        var that = this
        if(this.data.input==''){
            wx.showToast({
              title: '请输入意见',
              icon:'none'// 表示没有图标，仅显示文本
            })
        }
        else{
            wx.showLoading({
              title: '处理中',
              
            })
//使用 wx.cloud.callFunction() 调用一个名为 backfeed 的云函数，将用户输入的反馈内容传递给云函数。
            wx.cloud.callFunction({
                name:'backfeed',
                data:{
                    info:that.data.input1//传递 input1 的值（即用户输入的反馈内容）给云函数。
                },success(){
                    wx.navigateBack()//如果云函数调用成功，执行 success 回调函数，调用 wx.navigateBack() 返回到上一个页面。
                },
            })

        }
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

    /**
     * 生命周期函数--监听页面显示
     */
    onShow() {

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