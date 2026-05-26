// pages/start/start.js
const db = wx.cloud.database()

Page({

    /**
     * 页面的初始数据
     */
    data: {
        userInfo: '', // 用于存放获取的用户信息
        login_tab: 0,
        user: {
            name: '',
            password: ''
        },
        confirm: ''
    },

    // 输入用户名
    inputName: function (event) {
        console.log(event.detail.value)
        this.data.user.name = event.detail.value
    },

    // 输入密码
    inputPassword: function (event) {
        console.log(event.detail.value)
        this.data.user.password = event.detail.value
    },

    // 切换 tab
    tabSelect2(e) {
        this.setData({
            login_tab: e.currentTarget.dataset.id,
            scrollLeft2: (e.currentTarget.dataset.id - 1) * 60
        })
    },

    // 输入确认密码
    confirm(event) {
        console.log('确认的密码', event.detail.value)
        this.setData({
            confirm: event.detail.value
        })
    },

    // 注册功能
    submit() {
        let name = this.data.user.name
        let password = this.data.user.password
        let confirm = this.data.confirm
        console.log("点击了注册")
        console.log("name", name)
        console.log("password", this.data.user.password)

        // 校验用户名
        if (name.length < 2) {
            wx.showToast({
                icon: 'none',
                title: '用户名至少2位',
            })
            return
        }
        if (name.length > 10) {
            wx.showToast({
                icon: 'none',
                title: '用户名最多10位',
            })
            return
        }
        // 校验密码
        if (password != confirm) {
            wx.showToast({
                icon: 'none',
                title: '密码不一致',
            })
            return
        }

        // 注册功能的实现
        db.collection('users').where({
                name: this.data.user.name
            })
            .get().then(res => {
                console.log(res.data)
                if (res.data.length == 0) {
                    db.collection('users').add({
                        data: {
                            name: name,
                            password: password
                        },
                        success(res) {
                            console.log('注册成功', res)
                            wx.showToast({
                                title: '注册成功',
                            })
                        },
                        fail(res) {
                            console.log('注册失败', res)
                            wx.showToast({
                                title: '注册失败',
                                icon: 'error',
                            })
                        }
                    })
                } else {
                    wx.showToast({
                        icon: 'error',
                        title: '账户已存在',
                        duration: 2000
                    })
                }
            })
    },

    // 登录功能
    login(e) {
        console.log(e)
        wx.getUserProfile({
            desc: '必须授权才能继续使用', // 必填 声明获取用户个人信息后的用途，后续会展示在弹窗中
            success: (res) => {
                console.log('授权成功', res);
                wx.setStorageSync('user', res.userInfo)
                this.setData({
                    userInfo: res.userInfo
                })

                // 存储成功后检查
                console.log(wx.getStorageSync('user'));  // 检查是否成功存储

                // 跳转到工作页面
                wx.redirectTo({
                    url: '../work/work',
                })
            },
            fail: (err) => {
                console.log('授权失败', err);
            }
        })
    },

    // 登录事件
    loginEvent: function () {
        console.log('登录事件触发');
        console.log(this.data.user);  // 输出当前用户信息

        var user = this.data.user;
        db.collection('users')
            .where({
                name: this.data.user.name,
                password: this.data.user.password
            })
            .get().then(res => {
                console.log('数据库查询结果:', res.data);
                if (res.data.length == 1) {
                    console.log("登录成功！");
                    wx.setStorageSync('name', this.data.user.name);
                    wx.showToast({
                        title: '登录成功',
                        icon: 'success',
                        duration: 2000
                    });
                    // 跳转到工作页面
                    wx.redirectTo({
                        url: '../work/work',  // 使用 redirectTo 确保跳转时关闭当前页面
                    });
                } else {
                    console.log("登录失败！");
                    wx.showToast({
                        title: '用户名或密码错误',
                        icon: 'none',
                        duration: 2000
                    });
                }
            }).catch(err => {
                console.error('数据库查询错误:', err);
            });
    },

    // 退出登录
    loginOut() {
        this.setData({
            userInfo: ''
        })
        // 清空缓存
        wx.setStorageSync('user', null)
    },

    // 忘记密码
    forget() {
        wx.navigateTo({
            url: '../forget/forget',
        })
    },

    /**
     * 生命周期函数--监听页面加载
     */
    onLoad: function (options) {
        let user = wx.getStorageSync('user')
        this.setData({
            userInfo: user
        })
    },
})
