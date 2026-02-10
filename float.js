/**
 * 创建浮动标签输入框的通用方法
 * @param {Array} fields - 字段名数组
 * @returns {Object} - 返回包含 data 和 methods 的对象
 */
function createFloatLabelMixin(fields) {
  const data = {};
  const methods = {};

  fields.forEach(field => {
    data[field] = '';

    // 输入事件
    const inputMethodName = `onInput${capitalize(field)}`;
    methods[inputMethodName] = function(e) {
      this.setData({
        [field]: e.detail.value
      });
    };

    // 焦点事件
    const focusMethodName = `on${capitalize(field)}Focus`;
    methods[focusMethodName] = function(e) {
      wx.vibrateShort({
        type: 'light'
      });
      // 可以在这里添加其他效果，比如改变输入框背景色
      // 通过 this.setData 动态设置样式类
    };
    const blurMethodName = `on${capitalize(field)}Blur`;
    methods[blurMethodName] = function(e) {
      const value = this.data[field];
      // 可选，触摸震动
      if (!value || value.trim() === '') {
        wx.vibrateShort({
          type: 'medium'
        });
      }
    };
  });
  return { data, methods };
}
function capitalize(str) {
  return str.charAt(0).toUpperCase() + str.slice(1);
}

// 定义类型在对于页面js调用
const common_fields = {
  login: ['username', 'ids', 'password', 'confirmPassword', 'phone','userAnswer', 'send_code'],
  register: ['username', 'ids', 'password', 'confirmPassword', 'phone','userAnswer'],
  resetPassword: ['studentId', 'newPassword', 'confirmPassword','userAnswer','send_code'],
};

function createPresetMixin(presetName) {
  const fields = common_fields[presetName];
  if (!fields) {
    return { data: {}, methods: {} };
  }
  return createFloatLabelMixin(fields);
}

module.exports = {
  createFloatLabelMixin,
  createPresetMixin,
  common_fields
};