DROP TABLE IF EXISTS categories CASCADE ;

CREATE TABLE categories (
    id SERIAL PRIMARY KEY,          
    name VARCHAR(100) NOT NULL UNIQUE,
	color VARCHAR(50) NOT NULL  
);

DROP TABLE IF EXISTS tasks;

CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,          
    title VARCHAR(255) NOT NULL,    
    dueDate BIGINT NOT NULL,       
    isDone BOOLEAN NOT NULL DEFAULT TRUE,
    explanation TEXT,                
    categoryID INT NOT NULL,
    FOREIGN KEY (categoryID) REFERENCES categories(id)
);
