
const { app, BrowserWindow, ipcMain } = require('electron/main')
const path = require('path')
const fileSystem = require('fs')

const createWindow = () => {

  const win = new BrowserWindow({
    width: 1024,
    height: 768,

    webPreferences: {
      preload: path.join(__dirname, "preload.js"),
      contextIsolation: true,
      nodeIntegration: false

    }
  })
  
  win.setMenu(null)

  win.loadFile('index.html')
}

const dataDir = path.join(__dirname, "data")
const filePath = path.join(dataDir, "books.json")

function readBooks() {
  if (!fileSystem.existsSync(filePath)) return []
  const data = fileSystem.readFileSync(filePath, "utf8")
  return data.trim() !== "" ? JSON.parse(data) : []
}

// Add book
ipcMain.handle("add-book", (event, book) => {
  const books = readBooks()
  books.push(book)
  fileSystem.mkdirSync(dataDir, { recursive : true })
  fileSystem.writeFileSync(filePath, JSON.stringify(books, null, 2))
  return book
})

// View library
ipcMain.handle("view-library", () => {
  return readBooks()
})

app.whenReady().then(() => {

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      createWindow()
    }

  })

})

app.on('window-all-closed', () => {

  if (process.platform !== 'darwin') {
    app.quit()

  }

})