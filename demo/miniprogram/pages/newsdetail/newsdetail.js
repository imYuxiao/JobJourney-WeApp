// pages/newsdetail/newsdetail.js
const db = wx.cloud.database()
Page({

    /**
     * 页面的初始数据
     */
    data: {
        news: {}
    },

    /**
     * 生命周期函数--监听页面加载
     */
    

    onLoad(options) {
        // 获取新闻详情
        db.collection('news').doc(options.newsid).get().then(res => {
            console.log(res.data); // 输出获取的数据

            // 格式化时间字段
            const date = new Date(res.data.time); // 创建日期对象
            if (!isNaN(date.getTime())) { // 确保日期有效
                res.data.time = this.formatDate(date); // 更新 news 对象中的时间字段
            } else {
                console.error("无效的时间字段:", res.data.time);
            }

            // 设置数据到页面
            this.setData({
                news: res.data
            });
        }).catch(error => {
            console.error("获取新闻数据失败", error); // 错误处理
        });
    },

    // 格式化日期函数
    formatDate(date) {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0'); // 月份从0开始，+1
        const day = date.getDate().toString().padStart(2, '0'); // 保证两位数
        return `${year}-${month}-${day}`; // 返回格式化后的日期字符串
    }
})