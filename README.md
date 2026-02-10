## Float Label 微信小程序浮动标签解决方案

## 背景说明

在传统 Web 环境中，浮动标签（Floating Label）通常可以通过纯 CSS 实现，依赖诸如 `:focus`、`:placeholder-shown` 等伪类来感知输入框状态并控制样式。

然而，在微信小程序中，尤其是在Skyline 引擎渲染下，部分 Web 标准 CSS 能力并未被完整支持，例如：

- 无法使用 `:focus`、`:placeholder-shown` 等状态伪类
- CSS 无法直接感知 input 是否有值
- 样式控制与输入状态之间缺乏天然联动

因此，无法仅依赖 CSS 实现稳定、可控的浮动标签效果，需要通过JavaScript + 数据驱动的方式进行补偿实现。

本模块正是在上述背景下，对小程序中浮动标签输入框逻辑进行的抽象与封装。

------

## 功能概述

该模块提供了一种字段驱动的浮动标签逻辑生成方案，用于：

- 统一管理多个输入框的值
- 自动生成 input / focus / blur 事件处理方法
- 减少页面中重复的输入状态处理代码
- 提高表单逻辑的一致性与可维护性

------

## 文件结构

```text
.
├── float.js
├── README.md
└── usage_example/
    ├── login.wxml
    └── login.js
```

------

## 核心 API

### createFloatLabelMixin(fields)

根据字段数组生成浮动标签相关的 `data` 和 `methods`。

#### 参数说明

| 参数名 | 类型  | 说明                         |
| ------ | ----- | ---------------------------- |
| fields | Array | 需要生成输入逻辑的字段名数组 |

#### 返回值

```js
{
  data: Object,
  methods: Object
}
```

- `data`：包含所有字段的初始值（默认空字符串）
- `methods`：为每个字段生成对应的输入、聚焦、失焦处理方法

------

### 

基于预定义字段集合生成浮动标签 mixin，用于快速适配常见业务场景。

#### 参数说明

| 参数名     | 类型   | 说明             |
| ---------- | ------ | ---------------- |
| presetName | string | 预设字段分组名称 |

#### 当前内置分组

```js
const common_fields = {
  login: ['username'],
};
```

------

## 使用示例

### 1. 在页面中引入

```js
const { createPresetMixin } = require('../../utils/floatLabelMixin')

const floatLabel = createPresetMixin('login')

Page({
  data: {
    ...floatLabel.data
  },
  ...floatLabel.methods
})
```

------

### 2. 在 WXML 中绑定

```wxml
<input
  value="{{username}}"
  bindinput="onInputUsername"
  bindfocus="onUsernameFocus"
  bindblur="onUsernameBlur"
/>
```

浮动标签样式可通过 `data` 中字段是否为空来控制对应 class。

------

## 设计说明

### 为什么使用 mixin 形式？

- 避免在多个页面中重复编写输入处理逻辑
- 统一输入行为（如震动反馈、空值校验）
- 降低表单字段数量增加时的维护成本

------

## 已知一些问题

- 每个字段会生成独立的 input / focus / blur 方法，当字段数量较多时 methods 数量会增加
- 当前实现主要面向中小规模表单场景

------

## 适用场景

- 登录 / 注册 / 重置密码表单
- 多输入框、样式一致的表单页面
- 需要浮动标签但无法依赖 CSS 状态的微信小程序项目

------

## 后记

本方案面向原生微信小程序使用场景，在 Skyline 渲染引擎约束下实现浮动标签效果。

由于场景限制，当前实现并非最优解，仍有进一步优化的空间。欢迎在 Issue 中提出改进建议或讨论更合理的实现方式。