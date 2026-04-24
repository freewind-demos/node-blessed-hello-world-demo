import blessed from "blessed"

const screen = blessed.screen({
  smartCSR: true,
  title: "Blessed Demo",
})

const title = blessed.text({
  parent: screen,
  top: 1,
  left: "center",
  content: "Blessed Counter Demo",
  style: { bold: true, fg: "cyan" },
})

const hint = blessed.text({
  parent: screen,
  top: 3,
  left: "center",
  content: "Press Up/Down to change | Press Esc to exit",
  style: { fg: "gray" },
})

const counterBox = blessed.box({
  parent: screen,
  top: 5,
  left: "center",
  width: 30,
  height: 5,
  border: { type: "line" },
  tags: true,
  style: {
    border: { fg: "cyan" },
  },
})

const counterText = blessed.text({
  parent: counterBox,
  top: 1,
  left: "center",
  content: "0",
  style: { bold: true, fg: "white" },
})

let count = 0

function formatCount(value: number): string {
  return value > 0 ? `+${value}` : String(value)
}

function updateCounter(): void {
  counterText.setContent(formatCount(count))
  screen.render()
}

screen.key(["escape", "q", "Q", "C-c"], () => {
  screen.destroy()
  process.exit(0)
})

screen.key(["up"], () => {
  count += 1
  updateCounter()
})

screen.key(["down"], () => {
  count -= 1
  updateCounter()
})

screen.render()
updateCounter()
