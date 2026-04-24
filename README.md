# node-blessed-hello-world-demo

## 简介

Blessed 是一个高层终端界面库，提供了类似 React 的组件化方式来构建 TUI。

## 快速开始

### 环境要求

- Node.js >= 14

### 运行

```bash
pnpm install
pnpm start
```

## 概念讲解

### 创建屏幕

```javascript
import blessed from "blessed"

const screen = blessed.screen({
  smartCSR: true,
  title: "My App",
})
```

### 创建组件

```javascript
const box = blessed.box({
  parent: screen,
  top: 0,
  left: 0,
  width: 50,
  height: 10,
  content: "Hello",
  style: { fg: "white", bg: "black" },
})
```

### 键盘事件

```javascript
screen.key(["up", "down"], () => {
  // 处理上下键
})

screen.key(["escape", "q"], () => {
  process.exit(0)
})
```

### 渲染

```javascript
screen.render()
```

## 完整示例

```javascript
import blessed from "blessed"

const screen = blessed.screen({
  smartCSR: true,
  title: "Blessed Demo",
})

const title = blessed.text({
  parent: screen,
  top: 1,
  left: "center",
  content: "🎮 Blessed Counter Demo",
  style: { bold: true, fg: "cyan" },
})

const hint = blessed.text({
  parent: screen,
  top: 3,
  left: "center",
  content: "Press ↑↓ to change | Press Esc to exit",
  style: { fg: "gray" },
})

const counterBox = blessed.box({
  parent: screen,
  top: 5,
  left: "center",
  width: 30,
  height: 3,
  border: { type: "line" },
  style: { border: { fg: "cyan" } },
})

const counterText = blessed.text({
  parent: counterBox,
  top: 0,
  left: "center",
  content: "0",
  style: { bold: true, fg: "white" },
})

let count = 0

function updateCounter() {
  const display = count >= 0 ? "+".repeat(count) + count : String(count)
  counterText.setContent(display || "0")
  screen.render()
}

screen.key(["escape", "q", "Q"], () => process.exit(0))
screen.key(["up"], () => { count++; updateCounter() })
screen.key(["down"], () => { count--; updateCounter() })

screen.focus()
screen.render()
updateCounter()
```

## 完整讲解

Blessed 的核心概念是**屏幕 + 组件树**。

**Screen**: 最顶层容器，管理工作区、输入和渲染。

**组件**: Box、Text、List 等都是组件，需要 `parent` 指定父组件，使用 `top/left/width/height` 定位。

**事件**: `screen.key()` 监听键盘事件，支持单键和多键组合。

**渲染**: 修改组件内容后必须调用 `screen.render()` 才能看到变化。

Blessed 历史悠久，API 丰富，适合构建复杂 TUI 应用。
