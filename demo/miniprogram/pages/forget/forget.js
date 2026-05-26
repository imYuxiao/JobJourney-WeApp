// pages/forget/forget.js
const db = wx.cloud.database();
Page({
    data: {
        user: {
            name: '',
            password: '',
            phone: '',
            newpassword: '',  // 添加 newpassword 字段
        },
    },

    inputName: function (event) {
        console.log(event.detail.value);
        this.setData({
            'user.name': event.detail.value  // 使用 setData 更新数据
        });
    },

    inputPassword: function (event) {
        console.log(event.detail.value);
        this.setData({
            'user.password': event.detail.value
        });
    },

    inputPhone: function (event) {
        console.log(event.detail.value);
        this.setData({
            'user.phone': event.detail.value
        });
    },

    inputNewPassword: function (event) {  // 处理 newpassword 输入框
        console.log(event.detail.value);
        this.setData({
            'user.newpassword': event.detail.value
        });
    },

    change() {
        var name = this.data.user.name;
        let phone = this.data.user.phone;
        let newpassword = this.data.user.newpassword; // 获取 newpassword
        console.log("newpassword:", newpassword);  // 输出 newpassword 检查

        // 确保 newpassword 不为空，且符合长度要求
        if (newpassword.length < 6 || newpassword.length > 12) {
            wx.showToast({
                icon: 'none',
                title: '密码长度应大于6小于12',
            });
            return;
        }

        let userCollection = db.collection('users');
        
        // 查询用户名是否存在
        userCollection.where({
            name: name
        })
        .get().then(res => {
            console.log(res.data);
            if (res.data.length == 0) {
                wx.showToast({
                    icon: 'none',
                    title: '用户名不存在',
                });
                return;
            } else if (res.data[0].phone != phone) {
                wx.showToast({
                    icon: 'none',
                    title: '手机号或用户名错误',
                });
                return;
            } else {
                // 更新密码
                userCollection.where({
                    name: name
                })
                .update({
                    data: {
                        password: newpassword
                    }
                })
                .then(res => {
                    console.log('更新成功');
                    wx.showToast({
                        icon: '',
                        title: '更新成功',
                    });
                    this.setData({
                        'user.password': newpassword,  // 更新密码到 data 中
                    });
                }).catch(err => {
                    console.log('更新失败', err); // 失败提示错误信息
                });
            }
        });
    },

    onLoad(options) {
        // 页面加载时的初始化操作（如果有）
    },
});
