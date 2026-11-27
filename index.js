// import json server
const jsonServer=require('json-server')
// create server for resume builder using json server
const rbServer=jsonServer.create()
// enable route to db.json
const router=jsonServer.router('db.json')
// create middleware used by JSON server
const middlware=jsonServer.defaults()

// port
const PORT=3000

// use middlware
rbServer.use(middlware)

// use Router
rbServer.use(router)

// rbserver running
rbServer.listen(PORT,()=>{
  console.log(`RB-Server started running at PORT:${PORT}...and waiting for client request`);
  
})