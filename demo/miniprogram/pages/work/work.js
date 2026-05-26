// pages/work/work.js
import Toast from './components/toast/index';
import { getCates } from '../services/cate/cate';

Page({
  data: {
    cates: [],
  },
  async init() { 
    try {
      const cates = await this.getCategoriesFromAPI();
      this.setData({ cates });
    } catch (e) {
      console.error('获取商品分类列表失败', e);
      Toast({
        context: this,
        selector: '#t-toast',
        message: '获取商品分类列表失败',
        duration: 1000,
        icon: '',
      });
    }
  },

  async getCategoriesFromAPI() {
    // 假设这是调用 API 获取分类数据
    return [
      {
        _id: 1,
        name: '选岗位',
        url: '/pages/postings/postings',
        child_cate: [ //gardener
            { image: '/pages/work/components/image/财务管理师.jpg', name: '财务经理' },
            { image: '/pages/work/components/image/程序员.jpg', name: '技术人员' },
            { image: '/pages/work/components/image/历史学家.jpg', name: '教学人员' },
            { image: '/pages/work/components/image/护士.jpg', name: '医疗人员' },
            { image: '/pages/work/components/image/科学家.jpg', name: '科研工程师' },
            { image: '/pages/work/components/image/工程师.jpg', name: '机电工程师' },
            { image: '/pages/work/components/image/园艺师.jpg', name: '园艺师' },
            { image: '/pages/work/components/image/甜点师.jpg', name: '烘焙师' },
            { image: '/pages/work/components/image/明星艺人.jpg', name: '文娱艺人' },
            { image: '/pages/work/components/image/辩论家.jpg', name: '律师' },
        ],
      },
      {
        _id: 2,
        name: '找公司',
        url:'/pages/enterprises/enterprises',
        child_cate: [
          { image: '/pages/work/components/image/腾讯.jpg',name:'特大型企业'},
          { image: '/pages/work/components/image/新航道.png',name:'大型企业'},
          { image: '/pages/work/components/image/返利.png',name:'中型企业'},
          { image: '/pages/work/components/image/网壹.png',name:'小微型企业'},
        ],
      },
      {
        _id: 3,
        name: '找兼职',
        url:'/pages/skills/skills',
        child_cate: [
          { image: '/pages/work/components/image/技能.jpeg',name:'技能才艺',},
          { image: '/pages/work/components/image/艺术.jpeg',name:'艺术设计'},
          { image: '/pages/work/components/image/简单.jpeg',name:'简单易做'},
        ],
      },
    ];
  },
  onShow() {
  },
  onChange(e) {
    //console.log(e)
    const field = e.detail.item.name;
    const cates = this.data.cates; 
    //console.log(cates)
    // 遍历父级分类项，找到匹配的url
    let url = '';
    for (let category of cates) {
    // 遍历子项，找到匹配的子项
        for (let child of category.child_cate) {
            if (child.name === field) {
                url = category.url;  // 找到对应的父级url
                break;
            }
        }
        if (url) break;  // 如果找到了，跳出循环
    }
    //const cateId = e?.detail?.item?._id;
    //console.log(cateId) 
    wx.navigateTo({
      url: `${url}?field=${field}`
    });
  },
  onLoad() {
    this.init(true);
  },
});
