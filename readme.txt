start server:

cd C:\Users\udielba\Desktop\ReactProject\Project\server
npx nodemon index.js


start client:

cd C:\Users\udielba\Desktop\ReactProject\Project\client
npm start


.env:
DB_HOST=localhost
DB_USER=root
DB_PASS=udi147147
DB_NAME=customers_db



db_table:
CREATE TABLE customers (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL UNIQUE,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);



