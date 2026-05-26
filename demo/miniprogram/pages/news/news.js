// pages/news/news.js
const db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        newsList:[]
    },

    gotoNews:function(e)
    {
        var news = e.currentTarget.dataset.news
        wx.navigateTo({
          url: '../newsdetail/newsdetail?newsid='+news._id,
        })
        console.log(e.currentTarget.dataset.news)
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad(options) { 
        const db = wx.cloud.database();
        db.collection('news')
            .orderBy('time', 'desc')
            .get().then(res => {
                // 将 time 字段转换为 'year-month-day' 格式的字符串
                const formattedData = res.data.map(item => {
                    const date = new Date(item.time);
                    const year = date.getFullYear();
                    const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始，需要加1
                    const day = date.getDate().toString().padStart(2, '0');
                    
                    return {
                        ...item,
                        time: `${year}-${month}-${day}` // 格式化为 'year-month-day'
                    };
                });
                console.log(formattedData);
                this.setData({ newsList: formattedData });
            })
            .catch(error => {
                console.error("获取数据失败", error);
            });
    }
    
})