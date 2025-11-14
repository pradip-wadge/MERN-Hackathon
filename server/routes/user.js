const express = require('express')
const { resolve } = require('node:dns')
const pool = require('../utils/db')
const result = require('../utils/result')

const router = express.Router()


router.post('/user/register',(req,res)=>{
    const {first_name, last_name, email, password, mobile, birth} = req.body
    const sql = `insert into users(first_name, last_name, email, password, mobile, birth) values(?,?,?,?,?,?)`
    
    pool.query(sql,[first_name, last_name, email, password, mobile, birth],(error,data)=>{
        res.send(result.createResult(error,data))
    })
})

router.post('/user/login',(req,res)=>{
    const{email,password} = req.body
    const sql = `select id from users where email = ? and password = ?`

    pool.query(sql,[email,password],(error,data)=>{
        res.send(result.createResult(error,data))
    })
})

// router.post('/add',(req,res)=>{
//     const{p_name,p_desc,p_qnty,p_price} = req.body
//     const sql = `insert into products(p_name,p_desc,p_qnty,p_price) values(?,?,?,?)`

//     pool.query(sql,[p_name,p_desc,p_qnty,p_price],(error,data)=>{
//         res.send(result.createResult(error,data))
//     })
// })

router.get('/get/allMovies',(req,res)=>{
    const sql = `select * from movies`

    pool.query(sql,(error,data)=>{
        res.send(result.createResult(error,data))
    })
})

router.post('/update',(req,res)=>{
    const{password, newPassword} = req.body
    const sql = `update users set password = ? where password = ?`

    pool.query(sql,[newPassword,password],(error,data)=>{
        console.log(data)
        res.send(result.createResult(error,data))
    })
})

// router.delete('/:id',(req,res)=>{
//     const sql = `delete from products where p_id = ? `

//     const p_id = req.params.id

//     pool.query(sql,[p_id],(error,data)=>{
//         res.send(result.createResult(error,data))
//     })
// })

module.exports = router