let express = require('express');
let http = require('http');
let path = require('path');
let { Server } = require('socket.io');
let cors = require('cors');

let app = express();
let server = http.createServer(app);
let io = new Server(server);
let puerto = 3000;

let usuarios = {};
let usuariosArray = [];


app.use(cors({
    
    origin : '*' ,
    methods : ['POST','GET','OPTIONS'],
    allowedHeaders : ['Content-Type','Authorization']
    
}));

app.use(express.static(path.join('./files')));



io.on('connection', (socket) => {
    
    
    console.log(`Nuevo usuario conectado de id: ${socket.id}.`);
    
    
    socket.on('mensaje', (datos) => {
        
        socket.to(usuarios[datos.para]).emit('mensaje',datos);
        socket.emit('mensaje',datos);
        
        
        
    });
    
    socket.on('usuario', (dato) => {
       
        usuarios[dato.nombre] = socket.id ;
        console.log('Nombre agregado: ',usuarios);
        
        let unico = true ;
        for (let i = 0; i < usuariosArray.length; i++) {
            
        
           if (usuariosArray[i] === dato.nombre) {
           
              unico = false ;
              usuariosArray.splice(i,1);
             
           
           } 
           
           
        }
        
        
              socket.emit('unico', {
                  
                  valor : unico
                  
              }); 
              
              console.log(unico);
        
        usuariosArray.push(dato.nombre);
         
        
    });
    
    socket.on('consultarus', (datos) => {
        
        
        
        socket.emit('consultarus', {
            
            nombres: usuariosArray
            
        });
        
        console.log(`consulta de : ${datos.de}, usuarios diponibles: ${usuariosArray}`)
        
    });
    
   
    
    socket.on('disconnect', () => {
        
        console.log(`Usuario de id: ${socket.id} desconectado.`);
        
        for (let clave in usuarios ) {
           
           if(usuarios[clave] === socket.id)  {
               
              
              for (let i = 0; i < usuariosArray.length ; i++) {
                 
                 if (usuariosArray[i] === clave) {
                     
                 
                 usuariosArray.splice(i,1);
                  
                 } 
                
              } delete usuarios[clave];
           
           }
          
            
        }
        console.log(usuarios,usuariosArray);
        
        
       
    });
    
    
});



app.use(express.text());
app.get('/iniciar', (req,res) => {

    res.send('listo');
    
});




server.listen(puerto, '0.0.0.0', () => {
    
    console.log('Servidor corriendo en el puerto 3000...')
    
});
