// pages/enterprises/enterprises.js
const db = wx.cloud.database();

Page({
  /**
   * 页面的初始数据
   */
  data: {
    company: [], // 存储企业数据
  },

  /**
   * 生命周期函数--监听页面加载
   */
  onLoad(options) {
    // 判断是否有页面传参
    if (options && options.field) {
      this.loadCompanyDataByField(options.field);
    } else {
      // 如果没有传参，默认加载所有公司数据
      this.loadAllCompanyData();
    }
  },

  /**
   * 根据分类加载公司数据
   */
  loadCompanyDataByField(field) {
    let collectionName = '';
    // 根据传入的 field 参数选择不同的集合
    if (field === '特大型企业') {
      collectionName = 'company';
    } else if (field === '大型企业') {
      collectionName = 'company2';
    } else if (field === '中型企业') {
      collectionName = 'company3';
    } else if (field === '小微型企业') {
      collectionName = 'company4';
    } else {
      wx.showToast({
        title: '未找到匹配的分类',
        icon: 'none',
      });
      return;
    }

    this.loadCompanyData(collectionName);
  },

  /**
   * 加载所有企业数据（默认）
   */
  loadAllCompanyData() {
    this.loadCompanyData('company');
  },

  /**
   * 加载企业数据并处理图片 URL
   */
  loadCompanyData(collectionName) {
    const that = this;

    db.collection(collectionName)
      .get()
      .then(res => {
        const data = res.data;

        if (data.length === 0) {
          wx.showToast({
            title: '未找到企业数据',
            icon: 'none',
          });
          return;
        }

        // 收集所有图片路径
        const fileList = data.map(item => item.url);

        // 获取临时 URL
        wx.cloud.getTempFileURL({
          fileList: fileList,
          success: tempRes => {
            // 将临时 URL 替换到企业数据中
            const updatedData = data.map((item, index) => {
              item.url = tempRes.fileList[index].tempFileURL; // 替换为临时路径
              return item;
            });

            // 更新页面数据
            that.setData({
              company: updatedData,
            });
          },
          fail: err => {
            console.error('获取临时 URL 失败', err);
          },
        });
      })
      .catch(err => {
        console.error('获取公司数据失败', err);
        wx.showToast({
          title: '加载数据失败',
          icon: 'none',
        });
      });
  },
});
