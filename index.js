const jsonserver = require('json-server')
// import jsonserver that aldready installed
const server = jsonserver.create()
// create a server using json-server
server.use(jsonserver.defaults())
// returns a middleware used by  json server
// middleware-jsonparsing,security etc

const route=jsonserver.router('db.json')

server.use(route)



server.listen(3000,()=>{
  console.log('server is running in port ',3000);
  
})