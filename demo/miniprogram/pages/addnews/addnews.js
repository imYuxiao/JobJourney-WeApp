const db = wx.cloud.database();

Page({
    data: {
        newsInfo: {
            title: '',
            publisher: '',
            content: '',
        },
        imgList: [],
        titleError: '',
        publisherError: '',
        isSubmitting: false,
    },

    inputNews: function (e) {
        const item = e.target.dataset.item;
        const value = e.detail.value;

        this.setData({
            [`newsInfo.${item}`]: value
        });

        console.log(this.data.newsInfo);

        // 标题校验
        if (item === 'title') {
            if (value.length < 4 || value.length > 20) {
                this.setData({
                    titleError: '标题长度必须在4-20字之间'
                });
            } else {
                this.setData({
                    titleError: ''
                });
            }
        }

        // 发布人校验
        if (item === 'publisher') {
            if (!/^[\u4e00-\u9fa5]{2,}$/g.test(value)) {
                this.setData({
                    publisherError: '请输入有效的姓名'
                });
            } else {
                this.setData({
                    publisherError: ''
                });
            }
        }
    },

    ChooseImage() {
        wx.chooseImage({
            count: 9,
            sizeType: ['compressed'],
            sourceType: ['album'],
            success: (res) => {
                this.setData({
                    imgList: this.data.imgList.concat(res.tempFilePaths)
                });
            },
            fail: (err) => {
                console.error("选择图片失败:", err);
            }
        });
    },

    DelImg(e) {
        this.data.imgList.splice(e.currentTarget.dataset.index, 1);
        this.setData({
            imgList: this.data.imgList
        });
    },

    ViewImage(e) {
        wx.previewImage({
            urls: this.data.imgList,
            current: e.currentTarget.dataset.url
        });
    },

    submitForm: function () {
        // 检查是否有错误
        if (this.data.titleError || this.data.publisherError) {
            wx.showToast({
                title: '请修正输入错误',
                icon: 'none'
            });
            return;
        }

        // 设置提交状态
        this.setData({
            isSubmitting: true
        });

        var tasks = [];
        var imgList = this.data.imgList;

        for (var i = 0; i < imgList.length; i++) {
            const randomNumber = Math.floor(Math.random() * 1000000);
            const uploadTask = wx.cloud.uploadFile({
                cloudPath: 'news/' + randomNumber + '.jpg',
                filePath: this.data.imgList[i]
            });
            tasks.push(uploadTask);
        }

        Promise.all(tasks).then(res => {
            console.log("well done..");
            var urls = res.map(item => item.fileID);
            this.data.newsInfo.urls = urls;
            this.data.newsInfo.time = db.serverDate();

            return db.collection('news').add({
                data: this.data.newsInfo
            });
        }).then(res => {
            console.log(res);
            wx.showToast({ title: '提交成功', icon: 'success' });
        }).catch(err => {
            console.error(err);
            wx.showToast({ title: '提交失败', icon: 'none' });
        }).finally(() => {
            this.setData({
                isSubmitting: false
            });
        });
    },

    onLoad(options) {
        console.log(new Date());
    },
});
