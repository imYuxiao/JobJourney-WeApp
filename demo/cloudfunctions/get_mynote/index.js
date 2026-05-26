// cloudfunctions/get_mynote/index.js
const cloud = require('wx-server-sdk')
cloud.init({
  env: cloud.DYNAMIC_CURRENT_ENV
})
const db = cloud.database()

exports.main = async (event, context) => {
  const wxContext = cloud.getWXContext()
  const openid = wxContext.OPENID
  
  try {
    // 查询当前用户的简历记录
    const result = await db.collection('resumes')
      .where({
        _openid: openid  // 使用微信自动注入的_openid字段
      })
      .orderBy('createTime', 'desc') // 按创建时间倒序，获取最新的
      .limit(1)
      .get()
    
    return {
      success: true,
      data: result.data
    }
  } catch (err) {
    console.error('查询失败', err)
    return {
      success: false,
      errMsg: err.message
    }
  }
}