// cloudfunctions/updateProfile/index.js
const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()

exports.main = async (event, context) => {
  const { Cloudid, User_name } = event
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  
  try {
    // 更新用户信息
    // 这里假设你有一个 users 集合存储用户信息
    const result = await db.collection('users').where({
      _openid: openid
    }).update({
      data: {
        profile: Cloudid,
        updateTime: db.serverDate()
      }
    })
    
    // 如果没有找到用户记录，则创建一条新记录
    if (result.stats.updated === 0) {
      await db.collection('users').add({
        data: {
          _openid: openid,
          name: User_name || '',
          profile: Cloudid,
          createTime: db.serverDate(),
          updateTime: db.serverDate()
        }
      })
    }
    
    return {
      success: true,
      data: result
    }
  } catch (err) {
    console.error('更新失败', err)
    return {
      success: false,
      errMsg: err.message
    }
  }
}