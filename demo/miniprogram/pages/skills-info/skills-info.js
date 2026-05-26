// pages/skills-info/skills-info.js
const db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        news:{}
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) { 
        const collectionName = options.collectionName;
        //console.log(collectionName)
        db.collection(collectionName)
        .doc(options.newsid)
        .get()
        .then(res=>{
            this.setData({
                news:res.data,
            });
        });
    },
})