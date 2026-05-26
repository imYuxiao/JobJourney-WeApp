// pages/skills/skills.js
const db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        newList: []
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) {
        const field = options.field;

        let collectionName = '';
        // 根据 field 参数选择不同的集合
        if (field === '艺术设计') {
            collectionName = 'arts';
        } else if (field === '技能才艺') {
            collectionName = 'skills-info';
        } else if (field === '简单易做') {
            collectionName = 'easyList';
        } else {
            // 处理其他默认情况或错误
            wx.showToast({
                title: '未找到匹配的分类',
                icon: 'none',
            });
            return;
        }

        db.collection(collectionName)
            .get()
            .then(res => {
                //console.log(res.data)
                if (res.data.length === 0) {
                    //console.log("数据库没有数据");
                } else {
                    //console.log("返回的数据：", res.data);
                    this.setData({
                        newList: res.data
                    });
                    this.setData({ collectionName });
                }
            })
            .catch(err => {
                console.error("获取数据失败", err);
                wx.showToast({
                    title: '数据加载失败',
                    icon: 'none'
                });
            });
    },

    goToDetail:function(e)
    {
        //console.log(e)
        var news = e.currentTarget.dataset.skills
        const collectionName = this.data.collectionName;
        //console.log(collectionName)
        wx.navigateTo({
          //url: '../skills-info/skills-info?newsid='+news._id,
          url: `../skills-info/skills-info?newsid=${news._id}&collectionName=${collectionName}`,  
        })
    },
})