const mysql = require('mysql2')

const pool = mysql.createPool({
    user:'root',
    password:'Rohit@1234',
    host:'localhost',
    database:'hackthon'
})

module.exports = pool