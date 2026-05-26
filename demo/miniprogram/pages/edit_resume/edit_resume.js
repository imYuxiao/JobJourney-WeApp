// pages/pub_resume/pub_resume.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        imageList:[],//图片临时路径
        input1:'',   //姓名
        input2:'',  //年龄
        input3:'',  //毕业院校
        input4:'',   //专业
        input5:'', //主要教育一
        input6:'', //主要教育二
        input7:'', //联系方式
        input8:'', //在校经历
        input9:'', //项目经历
        input10:'',//个人荣誉
        picker:['初中','高中','中专/技校','大专','本科','硕士','博士'],
        index:null,
        picker2:['男','女'],
        index2:null,
        cloudid:''
    },
  async  get_mynote(){
        var that = this
        wx.showLoading({
          title: '加载中..',
          mask:true
        })
        wx.cloud.callFunction({
            name:'get_mynote',
            data:{
                
            },async success(res){
      
                console.log(res)
            var info =res.result.data[0]
              that.setData({
                  input1:info.name,
                  input2:info.age,
                  input3:info.alma,
                  input4:info.major,
                  input5:info.exp1,
                  input6:info.exp2,
                  input7:info.phone,
                  input8:info.school_exp,
                  input9:info.prj_exp,
                  input10:info.award,
                  index:that.data.picker.indexOf(info.cer),
                  index2:that.data.picker2.indexOf(info.sex),
                  cloudid:info.profile
              })
              await that.getTmppath(info.profile).then(res2 => {
                that.setData({
       
                  imageList:res2,
                 
                })
                wx.hideLoading({
                  success: (res) => {},
                })
              })


            },fail(err){
                console.log(err)
            }
        })
    },
    getTmppath: function (imgArr, i = 0) {     //异步获得本地连接 
        return new Promise((reslove, reject) => {
          //迭代体放在promise中
          let fileIDs = [];
          function gettmp(imgArr, i) {
            if (imgArr.length <= i) {
              //将fileIDs放入reslove中
              reslove(fileIDs);
              return;
            } else {
          wx.cloud.downloadFile({
            fileID: imgArr[i],
            success: res => {
              // get temp file path
              fileIDs.push(res.tempFilePath)
              console.log(res.tempFilePath)
              gettmp(imgArr, i + 1);
            },
            fail: err => {
              // handle error
            }
          })
            }
          }
          //不要忘记调用
          gettmp(imgArr, i);
        });
      },

    input1(e){
        console.log(e);
        this.setData({
          input1: e.detail.value
        })
    },
    input2(e){
        console.log(e);
        this.setData({
          input2: e.detail.value
        })
    },
    input3(e){
        console.log(e);
        this.setData({
          input3: e.detail.value
        })
    },
    input4(e){
        console.log(e);
        this.setData({
          input4: e.detail.value
        })
    },
    input5(e){
        console.log(e);
        this.setData({
          input5: e.detail.value
        })
    },
    input6(e){
        console.log(e);
        this.setData({
          input6: e.detail.value
        })
    },
    input7(e){
        console.log(e);
        this.setData({
          input7: e.detail.value
        })
    },
    input8(e){
        console.log(e);
        this.setData({
          input8: e.detail.value
        })
    },
    input9(e){
        console.log(e);
        this.setData({
          input9: e.detail.value
        })
    },
    input10(e){
        console.log(e);
        this.setData({
          input10: e.detail.value
        })
    },

	ViewImage(e) {
        wx.previewImage({
          urls: this.data.imageList,
          current: e.currentTarget.dataset.url
        });
      },
    PickerChange(e) {
        console.log(e);
        this.setData({
          index: e.detail.value
        })
      },
      PickerChange2(e) {
        console.log(e);
        this.setData({
          index2: e.detail.value
        })
      },
	DelImg(e) {
        this.data.imageList.splice(e.currentTarget.dataset.index, 1);
        this.setData({
          imageList: this.data.imageList
        })
},


	/**
	 * 生命周期函数--监听页面加载
	 */
	////////////////////////////////////////////////最难一部分promise处理异步
	upload: function (imgArr, i = 0) {     //上传图片到云端 递归上传
        return new Promise((reslove, reject) => {
          //迭代体放在promise中
          let fileIDs = [];
          function uploadImg(imgArr, i) {
            if (imgArr.length <= i) {
              //将fileIDs放入reslove中
              reslove(fileIDs);
              return;
            } else {
              let cloudPath = "goodimages/" + new Date().getTime() + imgArr[i].match(/\.[^.]+?$/)[0]; //文件名
              wx.cloud.uploadFile({
                cloudPath,
                filePath: imgArr[i],
                success: (res) => {
                  fileIDs.push(res.fileID);
                  uploadImg(imgArr, i + 1);
                },
              });
            }
          }
          //不要忘记调用
          uploadImg(imgArr, i);
        });
      },
  	chooseImg(e){
        const that = this
          wx.chooseMedia({
            count: 1,
            mediaType: ['image'],
            sourceType: ['album', 'camera'],
            camera: 'back',
            success(res) {
              console.log(res.tempFiles[0].tempFilePath)
              let t = that.data.imageList
              t.push(res.tempFiles[0].tempFilePath)
              that.setData({
                imageList:t
              })
            }
          })
        
      },


      async  publish(){
		var that = this
	
       if(this.data.input1==''||this.data.input2==''||this.data.input3==''||this.data.input4==''
       ||this.data.input5==''||this.data.input6==''||this.data.input7==''||this.data.input8==''
       ||this.data.input9==''||this.data.input10==''||this.data.index==null || this.data.index2==null){
		  wx.showToast({
			title: '请完整填写简历',
			icon:'none'
		  })
    }
 

		else if(this.data.imageList.length==0){
		  wx.showToast({
			title: '请上传证件照',
			icon:'none'
		  })
        }
 
		//表单不为空 开始上传
		else{
		  wx.showLoading({
			title: '发布中...',
			mask:true
		  })

          var sex = that.data.picker2[Number(that.data.index2)]
          var cer = that.data.picker[Number(that.data.index)]

      

  
            await that.upload(that.data.imageList).then(res3 => {

                wx.cloud.callFunction({
                    name:'edit_note',
                    data:{
                    sex:sex,
                    cer:cer,
                    name:that.data.input1,
                    age:that.data.input2,
                    alma:that.data.input3,
                    major:that.data.input4,
                    exp1:that.data.input5,
                    exp2:that.data.input6,
                    phone:that.data.input7,
                    school_exp:that.data.input8,
                    prj_exp:that.data.input9,
                    award:that.data.input10,
					profile:res3,
			
                    },success(res3){
                      wx.hideLoading({
                        success: (res) => {
                          wx.showToast({
                            title: '修改成功!',
                            mask:true,
                            duration:1500
                          })
                          setTimeout(function () {
                            wx.navigateBack({
                              delta: 1
                            });
                    }, 1500)
                        },
                        
                      })
                    },complete(rr){
                      console.log(rr)
                    }
                  })

            })
     
      

		}
      },
      



    /**
     * 生命周期函数--监听页面加载
     */
   async onLoad(options) {

    wx.showLoading({
      title: '加载中',
      mask:true
    })
    this.get_mynote()
 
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