// pages/intention/intention.js
Page({

    /**
     * 页面的初始数据
     */
    data: {
        picker2:['待业中','应届即将毕业','在职打算跳槽'],
        index2:null,
        input1:'',
        input2:'',
        input3:'',
        check:false
 
    },
    input1(e){
        this.setData({
            input1:e.detail.value
        })
    },
    input2(e){
        this.setData({
            input2:e.detail.value
        })
    },
    input3(e){
        this.setData({
            input3:e.detail.value
        })
    },
    PickerChange2(e) {
        console.log(e);
        this.setData({
          index2: e.detail.value
        })
      },
      publish(){
          var that = this
          if(that.data.input1==''||that.data.input2==''||that.data.input3==''||that.data.index==null){
              wx.showToast({
                title: '请完整输入!',
                icon:'none'
              })
          }
          

          var that = this
          wx.showLoading({
            title: '加载中',
            mask:true
          })
          var tmp = that.data.check?'edit_intention':'pub_intention'
          wx.cloud.callFunction({
              name:tmp,
             data:{

                 indus:that.data.input1,
                 place:that.data.index2,
                 income:that.data.input3,
                 status:that.data.picker2[that.data.index2]
             },success(res){
                 wx.navigateBack()
             }
          })
      },
      get_intention(){
          var that = this
            wx.showLoading({
              title: '处理中..',
            })
            wx.cloud.callFunction({
                name:'get_myintention',
                success(res){
                    if(res.result.data.length!=0){
                        var info = res.result.data[0]
                        that.setData({
                            input1:info.indus,
                            input2:info.place,
                            input3:info.income,
                            index2:that.data.picker2.indexOf(info.status),
                            check:true
                        })
                      
                    }
                    wx.hideLoading()
                    
               
                },fail(err){
                    console.log(err)
                }   
            })
      },
})