const mysql = require('mysql2');

// 创建单个连接
const connection = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '1234',
    database: 'mydb'
});

// 连接到数据库
connection.connect((err) => {
    if (err) {
        console.error('连接数据库失败: ' + err.stack);
        return;
    }
    console.log('成功连接到数据库');
    // 在这里可以执行数据库查询或其他操作
    const sql = 'SELECT * FROM users';
    connection.query(sql, (err, results) => {
        if (err) {
            console.error('查询失败: ' + err.stack);
            return;
        }
        console.log('查询结果: ', results);
        // 关闭连接
        connection.end();
    });
});