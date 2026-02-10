const floatLabel = createPresetMixin('login'); // 导入js库

data: {
  form: {
    username: '',
    password: ''
  },
  focusField: null
}

...floatLabel.methods, 


onInput(e) {
  const field = e.currentTarget.dataset.field
  this.setData({
    [`form.${field}`]: e.detail.value
  })
}

onFocus(e) {
  this.setData({
    focusField: e.currentTarget.dataset.field
  })
}

onBlur() {
  this.setData({
    focusField: null
  })
}



