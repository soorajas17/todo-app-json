const jsonServer = require("json-server");
const todoServer = jsonServer.create()

const middleware=jsonServer.defaults()
const router=jsonServer.router("db.json")

todoServer.use(middleware)
todoServer.use(router)

const PORT = 4000 || process.env.PORT
todoServer.listen(PORT, () => {
    console.log(`Todo server running successfully at ${PORT}`);
})