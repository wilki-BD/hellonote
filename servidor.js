let express = require('express');
let app = express();
let path = require('path');
let morgan = require('morgan');

let d = require('dotenv');
d.config();

let { Pool } = require('pg');
let pool = new Pool({

	connectionString: "postgresql://base23_opl9_user:3klFrH1scLluQLGHuehZdm8B9YDhZFwN@dpg-d705dgh4tr6s73e01lu0-a.oregon-postgres.render.com/base23_opl9" ,
	max: 30,
	min: 2,
	connectionTimeoutMillis: 30000,
	ssl: {rejectUnauthorized: false}

});

app.use(express.json());
app.use(express.static(path.join('./public')));
app.use(morgan('dev'));

let cors = require('cors');

app.use(cors({
    origin: '*',
    methods: ['GET', 'POST', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

async function guardar(datos,res) {


                let cliente;
                try {
                                                                                cliente = await pool.connect();
                        let r = await cliente.query('INSERT INTO notas (us,no,fe) VALUES ($1,$2,$3);',[datos.us,datos.no,datos.fe]);
                        
                        res.status(200).json({

				respuesta: 'nota guardada con exito.'

			});
                        await cliente.release();

                } catch (err) {

                        if (cliente) {                                                  cliente.release();
                        }
                        console.log(err);
			
                }
}


async function actualizar(datos,res) {


                let cliente;
                try {
                                                                                cliente = await pool.connect();
                        let r = await cliente.query('UPDATE notas SET us = $1, no = $2, fe = $3 WHERE no = $4 ;',[datos.us,datos.no,datos.fe,datos.noan]);
                        
                        res.status(200).json({

				respuesta: `nota actualizada con exito.`

			});
			//console.log(r.rows);
                        await cliente.release();

                } catch (err) {

                        if (cliente) {                                                  cliente.release();
                        }
                        console.log(err);
			
                }
}


async function mostrarLista(res) {


                let cliente;
                try {
                                                                                cliente = await pool.connect();
                        let r = await cliente.query('SELECT * FROM notas;');
                        
                        res.status(200).json({
                        
                        notas: r.rows
                        
});
                        await cliente.release();

                } catch (err) {

                        if (cliente) {                                                  cliente.release();
                        }
                        console.log(err);
			
                }
}


app.post('/guardar', (req,res) => {

	guardar(req.body,res);
	
});

app.post('/actualizar', (req,res) => {

	actualizar(req.body,res);
	
});



app.get('/lista', (req,res) => {
   
    mostrarLista(res);
    
});


app.listen(process.env.PORT || 3000, '0.0.0.0', () => {


	console.log("servidor en puerto 3000");

});
