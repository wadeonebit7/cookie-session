const express = require('express');
const session =  require('express-session');
const connection = require('./db.js');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');

app.use(express.static('public'));

app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: 'SECRETO',
    resave: false, // 
    saveUninitialized: true, // mantener inactividad
    cookie: {
        httpOnly: true,
        secure: false,
        maxAge: 1000 * 60 * 30
    }
}))


app.get('/', (req, res) => {
    res.render('login');
});




function verificarSesion(req, res, next){

    if(!req.session.usuario){

        return res.redirect('/login');

    }
    next();
}




app.post('/guardar', verificarSesion, (req, res) => {

    const { correo, titulo, contenido } = req.body;

    const query = 'INSERT INTO mensajes (username, correo, titulo, contenido) VALUES (?, ?, ?, ?)';

    connection.query(query, [req.session.usuario.username, correo, titulo, contenido], (err, results) => {
        if (err) {
            console.log('Error al guardar:', err);
            return res.render('error', { mensaje: 'Error al guardar la publicacion' });
        }

        res.redirect('/agradecimiento');

    })
});

app.get('/agradecimiento', (req, res) => {
    
    res.render('agradecimiento', {
        persona: req.session.usuario.username
    })
})




app.get('/login', (req, res) => {
    
    res.render('login');

});

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    const sql = 'SELECT * FROM usuarios WHERE username = ? AND password = ?';

    connection.query(sql, [username, password], (err, resultados) => {
        if(err){
            console.log(err);
            return;
        }

        if(resultados.length > 0){
            req.session.usuario = resultados[0];
            res.redirect('/panel');
        }else{
            res.send("Usuario o contraseña incorrectos")
        }
    })
})

app.get("/panel", (req, res) => {
    if(!req.session.usuario){
        return res.redirect("/login");
    }

    res.render("dashboard", {
        user: req.session.usuario.username
    });
})

app.listen(port, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});