const mysql = require("mysql2");

const connection = mysql.createConnection({
    host:'localhost',
    user: 'root',
    password: '',
    database: 'plataforma'
});
connection.connect(function (err) {
    if (err) {
        console.log('error connectiong:' + err.stack);
    }
    console.log('connected successfully to DB')
})

module.exports = connection;