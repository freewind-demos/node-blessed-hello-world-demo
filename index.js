import blessed from "blessed"

const screen = blessed.screen({
  smartCSR: true,
  title: "Blessed Demo",
})

// 标题
const title = blessed.text({
  parent: screen,
  top: 1,
  left: "center",
  content: "🎮 Blessed Counter Demo",
  style: { bold: true, fg: "cyan" },
})

// 说明
const hint = blessed.text({
  parent: screen,
  top: 3,
  left: "center",
  content: "Press ↑↓ to change | Press Esc to exit",
  style: { fg: "gray" },
})

// 计数器显示
const counterBox = blessed.box({
  parent: screen,
  top: 5,
  left: "center",
  width: 30,
  height: 3,
  border: { type: "line" },
  style: {
    border: { fg: "cyan" },
  },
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
  counterText.setContent(String(count))
  // 美化显示，前面加空格
  const display = count >= 0 ? "+".repeat(count) + count : String(count)
  counterText.setContent(display || "0")
  screen.render()
}

// 键盘事件
screen.key(["escape", "q", "Q"], () => {
  process.exit(0)
})

screen.key(["up"], () => {
  count++
  updateCounter()
})

screen.key(["down"], () => {
  count--
  updateCounter()
})

// 焦点到 screen
screen.append(blessed.text({ content: "" }))
screen.focus()
screen.render()

// 初始提示
updateCounter()
