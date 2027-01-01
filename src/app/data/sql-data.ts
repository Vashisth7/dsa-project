export interface SqlTablePreview {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface SqlQuestion {
  id: string;
  title: string;
  category: 'Queries & Ranking' | 'JOINs' | 'NULL Handling' | 'Procedures & Triggers' | 'Core SQL';
  difficulty: 'Easy' | 'Medium' | 'Hard';
  question: string;
  shortAnswer: string;
  sql: string;
  altSqlLabel?: string;
  altSql?: string;
  tables?: SqlTablePreview[];
  gotchas: string[];
  companies: string[];
}

export const SQL_QUESTIONS: SqlQuestion[] = [
  {
    id: 'sql-create-database',
    title: 'How to Create, Use & Drop a Database',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'How do you create a new database, select it for queries, view existing databases, and delete it?',
    shortAnswer: 'Use CREATE DATABASE name; to create, USE name; to switch to it, SHOW DATABASES; to list all, and DROP DATABASE name; to delete.',
    sql: `-- Create a new database safely (skips error if it already exists)
CREATE DATABASE IF NOT EXISTS company_db;

-- Switch into your database before creating tables
USE company_db;

-- List all available databases (MySQL)
SHOW DATABASES;

-- Delete a database permanently (careful!)
DROP DATABASE IF EXISTS old_test_db;`,
    gotchas: [
      'Always check which database you are using (`USE company_db;`) before running CREATE TABLE or DELETE.',
      'In PostgreSQL, switch databases with `\\c company_db` and list them with `\\l`.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-create-alter-table',
    title: 'Create, Alter & Drop Tables',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Write SQL commands to create an Employees table, add a new column later, rename/modify a column, and remove a column.',
    shortAnswer: 'Use CREATE TABLE to define columns, ALTER TABLE to change structure later, and DROP TABLE to delete the table.',
    sql: `-- 1. Create a table with columns and rules
CREATE TABLE Employees (
    emp_id INT PRIMARY KEY,
    emp_name VARCHAR(80) NOT NULL,
    email VARCHAR(100) UNIQUE,
    salary DECIMAL(10, 2) DEFAULT 30000.00,
    join_date DATE
);

-- 2. Add a new column later
ALTER TABLE Employees ADD COLUMN phone VARCHAR(15);

-- 3. Change a column data type (MySQL)
ALTER TABLE Employees MODIFY COLUMN emp_name VARCHAR(120) NOT NULL;

-- 4. Remove a column
ALTER TABLE Employees DROP COLUMN phone;

-- 5. Delete table completely
DROP TABLE IF EXISTS TempEmployees;`,
    gotchas: [
      'ALTER TABLE changes structure only — it keeps your existing rows (unless you drop a column).',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-basic-crud',
    title: 'Basic CRUD Queries (INSERT, SELECT, UPDATE, DELETE)',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Write the 4 basic SQL queries to add a row, read rows, update a value, and delete a row.',
    shortAnswer: 'CRUD stands for Create (INSERT), Read (SELECT), Update (UPDATE), and Delete (DELETE).',
    sql: `-- CREATE: add new rows
INSERT INTO Employees (emp_id, emp_name, email, salary)
VALUES (1, 'Aarav', 'aarav@mail.com', 55000),
       (2, 'Diya',  'diya@mail.com',  62000);

-- READ: fetch all or selected columns
SELECT emp_name, salary FROM Employees;

-- UPDATE: always include WHERE so you don't edit every row!
UPDATE Employees
SET salary = 60000
WHERE emp_id = 1;

-- DELETE: always include WHERE so you don't wipe the whole table!
DELETE FROM Employees
WHERE emp_id = 2;`,
    gotchas: [
      'Forgetting the WHERE clause in UPDATE or DELETE modifies EVERY single row in the table!',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-pk-fk-unique',
    title: 'Primary Key vs Foreign Key vs Unique Key',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'What are Primary Key, Foreign Key, and Unique Key? Show how they connect two tables.',
    shortAnswer: 'Primary Key uniquely identifies every row (no NULLs). Foreign Key links to another table’s Primary Key. Unique Key prevents duplicates (allows NULL).',
    sql: `-- Parent table: dept_id is the PRIMARY KEY
CREATE TABLE Departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(60) UNIQUE NOT NULL
);

-- Child table: dept_id is a FOREIGN KEY linking back to Departments
CREATE TABLE Employees (
    emp_id INT PRIMARY KEY,                -- Unique + NOT NULL (only 1 per table)
    email VARCHAR(100) UNIQUE,             -- No duplicates (allows NULL)
    emp_name VARCHAR(80) NOT NULL,
    dept_id INT,
    FOREIGN KEY (dept_id) REFERENCES Departments(dept_id)
);`,
    tables: [
      {
        title: 'Primary vs Foreign vs Unique Key',
        headers: ['Feature', 'Primary Key', 'Unique Key', 'Foreign Key'],
        rows: [
          ['Duplicates allowed?', 'No', 'No', 'Yes'],
          ['NULL allowed?', 'No', 'Yes (usually 1)', 'Yes'],
          ['How many per table?', 'Only 1', 'Multiple', 'Multiple'],
          ['Main Job', 'Identify each row', 'Keep column values unique', 'Link two tables together'],
        ],
      },
    ],
    gotchas: [
      'You cannot insert an employee with dept_id = 99 if department 99 does not exist in Departments.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-distinct-order-limit',
    title: 'DISTINCT, ORDER BY & LIMIT / TOP',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'How do you remove duplicate values in output, sort results, and fetch only the top 5 rows?',
    shortAnswer: 'Use DISTINCT for unique values, ORDER BY ASC/DESC to sort, and LIMIT (or TOP in SQL Server) to cap row count.',
    sql: `-- Show unique departments only
SELECT DISTINCT dept_id FROM Employees;

-- Top 5 highest-paid employees (MySQL / PostgreSQL)
SELECT emp_name, salary
FROM Employees
ORDER BY salary DESC
LIMIT 5;

-- SQL Server version uses TOP
SELECT TOP 5 emp_name, salary
FROM Employees
ORDER BY salary DESC;`,
    gotchas: [
      'Default sort order for ORDER BY is ASC (smallest to largest). Use DESC for highest first.',
    ],
    companies: ['tcs', 'wipro', 'infosys', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-operators-between-in',
    title: 'AND, OR, NOT, IN & BETWEEN Operators',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'How do you filter rows using ranges, lists of values, and combined conditions?',
    shortAnswer: 'BETWEEN checks an inclusive range, IN matches a list cleanly, and AND/OR/NOT combine rules.',
    sql: `-- Salary between 40,000 and 70,000 (both ends included!)
SELECT emp_name, salary
FROM Employees
WHERE salary BETWEEN 40000 AND 70000;

-- Match multiple departments cleanly (shorter than OR chains)
SELECT emp_name, dept_id
FROM Employees
WHERE dept_id IN (10, 20, 30);

-- Combine AND / OR safely with parentheses!
SELECT emp_name, dept_id, salary
FROM Employees
WHERE (dept_id = 10 OR dept_id = 20)
  AND salary >= 50000;`,
    gotchas: [
      'AND runs before OR — always wrap OR conditions in parentheses `(...)`!',
    ],
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-auto-increment-default',
    title: 'AUTO_INCREMENT / SERIAL & DEFAULT Values',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'How do you automatically generate unique IDs for new rows and fill default values?',
    shortAnswer: 'Use AUTO_INCREMENT (MySQL), SERIAL / IDENTITY (PostgreSQL), or IDENTITY(1,1) (SQL Server) along with DEFAULT.',
    sql: `-- MySQL: ID increases 1, 2, 3 automatically
CREATE TABLE Users (
    user_id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(50) NOT NULL,
    role VARCHAR(20) DEFAULT 'USER',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- No need to pass user_id, role, or created_at!
INSERT INTO Users (username) VALUES ('aarav_dev');`,
    gotchas: [
      'Deleting a row does NOT reuse its old auto-increment ID — gaps like 1, 2, 4 are completely normal.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'sql-data-types',
    title: 'Common SQL Data Types (INT, VARCHAR, CHAR, DECIMAL)',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'What is the difference between CHAR and VARCHAR, and why use DECIMAL instead of FLOAT for money?',
    shortAnswer: 'CHAR has fixed length (pads spaces), VARCHAR stores only what you type. DECIMAL keeps exact digits for currency while FLOAT can round slightly.',
    sql: `CREATE TABLE Products (
    product_id INT PRIMARY KEY,
    code CHAR(6),                -- Always 6 chars (e.g., 'PRD001')
    title VARCHAR(100),          -- Flexible length up to 100 chars
    description TEXT,            -- Long text
    price DECIMAL(10, 2),        -- Exact money (up to 99999999.99)
    in_stock BOOLEAN,            -- TRUE / FALSE
    created_on DATE              -- YYYY-MM-DD
);`,
    tables: [
      {
        title: 'CHAR vs VARCHAR',
        headers: ['Type', 'Storage for "Hi"', 'Best For'],
        rows: [
          ['CHAR(10)', '10 chars (padded spaces)', 'Fixed codes (US, IN, PIN)'],
          ['VARCHAR(10)', '2 chars + tiny length byte', 'Names, emails, cities'],
        ],
      },
    ],
    gotchas: [
      'Never store prices or salaries in FLOAT/DOUBLE — tiny binary rounding errors break financial totals!',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'epam', 'zoho', 'deloitte'],
  },
  {
    id: 'sql-nth-highest-salary',
    title: 'Second, Third & N-th Highest Salary',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Write SQL queries to find the 2nd highest, 3rd highest, and general N-th highest distinct salary from an Employees table.',
    shortAnswer: 'Use DENSE_RANK() window function (works cleanly with duplicate salaries) or subquery/LIMIT OFFSET.',
    sql: `-- 1. General N-th highest distinct salary (Best: handles ties cleanly)
WITH RankedSalaries AS (
    SELECT emp_name, salary,
           DENSE_RANK() OVER (ORDER BY salary DESC) AS rnk
    FROM Employees
)
SELECT DISTINCT salary AS nth_highest_salary
FROM RankedSalaries
WHERE rnk = 2;  -- Change 2 to 3 or N

-- 2. Classic 2nd highest salary using MAX subquery
SELECT MAX(salary) AS second_highest_salary
FROM Employees
WHERE salary < (SELECT MAX(salary) FROM Employees);`,
    altSqlLabel: 'Alternative: LIMIT / OFFSET & Correlated Subquery',
    altSql: `-- MySQL / PostgreSQL (LIMIT & OFFSET)
SELECT DISTINCT salary
FROM Employees
ORDER BY salary DESC
LIMIT 1 OFFSET 1;  -- OFFSET = N - 1 (1 for 2nd, 2 for 3rd)

-- Correlated Subquery (Classic ANSI SQL — works everywhere)
SELECT DISTINCT e1.salary
FROM Employees e1
WHERE (3 - 1) = (
    SELECT COUNT(DISTINCT e2.salary)
    FROM Employees e2
    WHERE e2.salary > e1.salary
);`,
    tables: [
      {
        title: 'Sample Employees',
        headers: ['emp_id', 'emp_name', 'salary'],
        rows: [
          ['1', 'Aarav', '90000'],
          ['2', 'Diya', '85000'],
          ['3', 'Rohan', '85000'],
          ['4', 'Meera', '70000'],
        ],
      },
      {
        title: 'Result (2nd Highest Distinct)',
        headers: ['nth_highest_salary'],
        rows: [['85000']],
      },
    ],
    gotchas: [
      'Use DENSE_RANK(), not ROW_NUMBER() or RANK(), when two employees share the highest salary.',
      'Always use DISTINCT salary with LIMIT/OFFSET so tied top salaries do not return the 1st salary again.',
      'If fewer than N distinct salaries exist, DENSE_RANK returns 0 rows whereas scalar MAX() returns NULL.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'deloitte'],
  },
  {
    id: 'sql-join-types',
    title: 'All SQL JOIN Types Explained',
    category: 'JOINs',
    difficulty: 'Easy',
    question: 'Explain INNER, LEFT, RIGHT, FULL OUTER, SELF, and CROSS JOIN with examples and row counts.',
    shortAnswer: 'JOINs combine rows from tables based on a related column. Choose the type based on whether unmatched rows should be kept.',
    sql: `-- INNER JOIN: only matching rows in both tables
SELECT e.emp_name, d.dept_name
FROM Employees e
INNER JOIN Departments d ON e.dept_id = d.dept_id;

-- LEFT JOIN: all employees, even if dept_id is NULL/unmatched
SELECT e.emp_name, d.dept_name
FROM Employees e
LEFT JOIN Departments d ON e.dept_id = d.dept_id;

-- RIGHT JOIN: all departments, even with 0 employees
SELECT e.emp_name, d.dept_name
FROM Employees e
RIGHT JOIN Departments d ON e.dept_id = d.dept_id;

-- FULL OUTER JOIN: all rows from both tables (use LEFT UNION RIGHT in MySQL)
SELECT e.emp_name, d.dept_name
FROM Employees e
FULL OUTER JOIN Departments d ON e.dept_id = d.dept_id;`,
    altSqlLabel: 'SELF JOIN & CROSS JOIN',
    altSql: `-- SELF JOIN: pair each employee with their manager in the same table
SELECT e.emp_name AS employee, m.emp_name AS manager
FROM Employees e
LEFT JOIN Employees m ON e.manager_id = m.emp_id;

-- CROSS JOIN: Cartesian product (rows = |A| × |B|)
SELECT e.emp_name, d.dept_name
FROM Employees e
CROSS JOIN Departments d;`,
    tables: [
      {
        title: 'Quick JOIN Cheat Table',
        headers: ['JOIN Type', 'Keeps Unmatched Left?', 'Keeps Unmatched Right?', 'Common Use Case'],
        rows: [
          ['INNER JOIN', 'No', 'No', 'Matched orders & customers'],
          ['LEFT JOIN', 'Yes (NULL right)', 'No', 'Employees with or without dept'],
          ['RIGHT JOIN', 'No', 'Yes (NULL left)', 'All depts including empty ones'],
          ['FULL OUTER JOIN', 'Yes', 'Yes', 'Reconciling two data sources'],
          ['SELF JOIN', 'Depends on LEFT/INNER', 'N/A', 'Employee → Manager hierarchy'],
          ['CROSS JOIN', 'All pairs', 'All pairs', 'Generating size × color combos'],
        ],
      },
    ],
    gotchas: [
      'MySQL does not support FULL OUTER JOIN directly — emulate it with LEFT JOIN UNION RIGHT JOIN.',
      'Filtering a RIGHT-table column inside WHERE after a LEFT JOIN silently turns it into an INNER JOIN. Put that filter in the ON clause instead.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'deloitte'],
  },
  {
    id: 'sql-null-handling',
    title: 'NULL Value Handling in SQL',
    category: 'NULL Handling',
    difficulty: 'Easy',
    question: 'How does SQL treat NULL values in comparisons, aggregates, and functions like COALESCE, IFNULL, and NULLIF?',
    shortAnswer: 'NULL means "unknown / missing", never zero or empty string. Comparing with = NULL always evaluates to UNKNOWN.',
    sql: `-- Finding NULLs (never use = NULL or != NULL)
SELECT emp_name FROM Employees WHERE bonus IS NULL;
SELECT emp_name FROM Employees WHERE bonus IS NOT NULL;

-- Replacing NULL with a fallback value
SELECT emp_name,
       COALESCE(bonus, 0) AS safe_bonus,           -- ANSI standard (first non-NULL)
       COALESCE(phone, email, 'No Contact') AS contact
FROM Employees;

-- Avoiding division-by-zero with NULLIF(a, b)
-- Returns NULL if a = b, otherwise returns a
SELECT total_sales / NULLIF(total_orders, 0) AS avg_order_value
FROM Sales;

-- Aggregate behavior with NULLs
SELECT COUNT(*) AS total_rows,
       COUNT(bonus) AS non_null_bonus_rows,
       AVG(bonus) AS avg_of_non_null_only,
       AVG(COALESCE(bonus, 0)) AS avg_treating_null_as_zero
FROM Employees;`,
    tables: [
      {
        title: 'NULL Behavior Summary',
        headers: ['Expression', 'Result', 'Why'],
        rows: [
          ['NULL = NULL', 'UNKNOWN (falsy)', 'Unknown might differ from unknown'],
          ['NULL IS NULL', 'TRUE', 'Special predicate for NULL check'],
          ['10 + NULL', 'NULL', 'Arithmetic with unknown is unknown'],
          ['COUNT(*) vs COUNT(col)', 'All vs Non-NULL', 'COUNT(col) skips NULL values'],
          ['COALESCE(NULL, 5, 9)', '5', 'Returns first non-NULL argument'],
          ['NULLIF(0, 0)', 'NULL', 'Prevents divide-by-zero errors'],
        ],
      },
    ],
    gotchas: [
      'In NOT IN (1, 2, NULL), the entire query returns 0 rows because x != NULL is UNKNOWN. Use NOT EXISTS instead.',
      'MySQL uses IFNULL(a, b), SQL Server uses ISNULL(a, b), Oracle uses NVL(a, b) — COALESCE() works in all of them.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte'],
  },
  {
    id: 'sql-stored-procedures',
    title: 'Stored Procedures (IN / OUT Parameters)',
    category: 'Procedures & Triggers',
    difficulty: 'Medium',
    question: 'What is a stored procedure? Write one with IN and OUT parameters and explain how it differs from a function.',
    shortAnswer: 'A stored procedure is a precompiled block of SQL statements stored in the database that accepts parameters, supports transactions, and can be reused with CALL / EXEC.',
    sql: `-- MySQL Stored Procedure: fetch department employee count & average salary
DELIMITER //
CREATE PROCEDURE GetDeptStats(
    IN p_dept_id INT,
    OUT p_emp_count INT,
    OUT p_avg_salary DECIMAL(10, 2)
)
BEGIN
    SELECT COUNT(*), AVG(salary)
    INTO p_emp_count, p_avg_salary
    FROM Employees
    WHERE dept_id = p_dept_id;
END //
DELIMITER ;

-- Calling the procedure
CALL GetDeptStats(10, @cnt, @avg_sal);
SELECT @cnt AS employee_count, @avg_sal AS avg_salary;`,
    tables: [
      {
        title: 'Stored Procedure vs User-Defined Function',
        headers: ['Feature', 'Stored Procedure', 'Function'],
        rows: [
          ['Return value', '0, 1, or multiple (via OUT)', 'Must return exactly 1 value/table'],
          ['Called inside SELECT', 'No (use CALL / EXEC)', 'Yes (can use in SELECT / WHERE)'],
          ['DML (INSERT/UPDATE/DELETE)', 'Allowed', 'Usually restricted'],
          ['Transactions (COMMIT/ROLLBACK)', 'Allowed', 'Not allowed'],
        ],
      },
    ],
    gotchas: [
      'Explain benefits: reduces network round-trips, improves security (prevents SQL injection via parameters), and centralizes business logic.',
      'In SQL Server use EXEC GetDeptStats @dept_id = 10; in MySQL use CALL.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'deloitte'],
  },
  {
    id: 'sql-triggers',
    title: 'Triggers (BEFORE / AFTER Audit Log)',
    category: 'Procedures & Triggers',
    difficulty: 'Medium',
    question: 'What is a SQL trigger? Write an AFTER UPDATE trigger to log salary changes into an audit table.',
    shortAnswer: 'A trigger is an automatic database callback that executes before or after an INSERT, UPDATE, or DELETE event on a table.',
    sql: `-- Audit table to record salary changes
CREATE TABLE SalaryAudit (
    audit_id INT AUTO_INCREMENT PRIMARY KEY,
    emp_id INT,
    old_salary DECIMAL(10, 2),
    new_salary DECIMAL(10, 2),
    changed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- AFTER UPDATE trigger (MySQL syntax)
DELIMITER //
CREATE TRIGGER trg_after_salary_update
AFTER UPDATE ON Employees
FOR EACH ROW
BEGIN
    IF OLD.salary <> NEW.salary THEN
        INSERT INTO SalaryAudit (emp_id, old_salary, new_salary)
        VALUES (OLD.emp_id, OLD.salary, NEW.salary);
    END IF;
END //
DELIMITER ;`,
    altSqlLabel: 'BEFORE INSERT Validation Trigger Example',
    altSql: `DELIMITER //
CREATE TRIGGER trg_before_emp_insert
BEFORE INSERT ON Employees
FOR EACH ROW
BEGIN
    IF NEW.salary < 0 THEN
        SIGNAL SQLSTATE '45000'
        SET MESSAGE_TEXT = 'Salary cannot be negative';
    END IF;
END //
DELIMITER ;`,
    tables: [
      {
        title: 'OLD vs NEW Availability',
        headers: ['Event', 'OLD row', 'NEW row'],
        rows: [
          ['INSERT', 'Not available', 'Available'],
          ['UPDATE', 'Previous values', 'Updated values'],
          ['DELETE', 'Deleted values', 'Not available'],
        ],
      },
    ],
    gotchas: [
      'Triggers fire automatically — unlike stored procedures, you never call a trigger manually.',
      'Overusing triggers can hurt write performance and make debugging hidden side effects harder.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree'],
  },
  {
    id: 'sql-where-vs-having',
    title: 'WHERE vs HAVING Clause',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'What is the difference between WHERE and HAVING in SQL? Show both in a single query.',
    shortAnswer: 'WHERE filters individual rows BEFORE grouping; HAVING filters grouped/aggregated results AFTER GROUP BY.',
    sql: `-- Find departments where active employees have avg salary > 60000
SELECT dept_id, COUNT(*) AS active_count, AVG(salary) AS avg_salary
FROM Employees
WHERE status = 'ACTIVE'           -- 1. Filter individual rows first
GROUP BY dept_id                  -- 2. Group remaining rows
HAVING AVG(salary) > 60000        -- 3. Filter aggregated groups
ORDER BY avg_salary DESC;         -- 4. Sort final output`,
    gotchas: [
      'You cannot use aggregate functions like SUM() or COUNT() directly inside WHERE.',
      'Logical SQL execution order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte'],
  },
  {
    id: 'sql-find-delete-duplicates',
    title: 'Find & Delete Duplicate Records',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'How do you identify duplicate emails in a Users table and delete duplicates while keeping one row?',
    shortAnswer: 'Use GROUP BY with HAVING COUNT(*) > 1 to find duplicates, and ROW_NUMBER() or self-join DELETE to remove extras.',
    sql: `-- 1. Find duplicate emails
SELECT email, COUNT(*) AS occurrences
FROM Users
GROUP BY email
HAVING COUNT(*) > 1;

-- 2. Delete duplicates keeping the lowest user_id (PostgreSQL / SQL Server)
WITH RankedUsers AS (
    SELECT user_id,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id) AS rn
    FROM Users
)
DELETE FROM Users
WHERE user_id IN (SELECT user_id FROM RankedUsers WHERE rn > 1);

-- MySQL 8+ CTE syntax uses multi-table DELETE:
-- WITH RankedUsers AS (
--     SELECT user_id,
--            ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id) AS rn
--     FROM Users
-- )
-- DELETE u FROM Users u
-- INNER JOIN RankedUsers r ON u.user_id = r.user_id
-- WHERE r.rn > 1;`,
    altSqlLabel: 'MySQL Self-Join DELETE',
    altSql: `DELETE u1
FROM Users u1
INNER JOIN Users u2
    ON u1.email = u2.email
   AND u1.user_id > u2.user_id;`,
    gotchas: [
      'Always run a SELECT preview first before executing a DELETE in production.',
      'Add a UNIQUE constraint afterward so duplicates cannot re-enter.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'ltimindtree', 'deloitte'],
  },
  {
    id: 'sql-delete-truncate-drop',
    title: 'DELETE vs TRUNCATE vs DROP',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Compare DELETE, TRUNCATE, and DROP in terms of command type, WHERE clause, rollback, and table structure.',
    shortAnswer: 'DELETE removes selected rows (DML), TRUNCATE wipes all rows fast (DDL), and DROP removes the entire table definition and data (DDL).',
    sql: `-- DELETE: remove specific rows (fires triggers, rollback-safe)
DELETE FROM Employees WHERE emp_id = 105;

-- TRUNCATE: remove all rows, reset auto-increment (DDL, very fast)
TRUNCATE TABLE TempLogs;

-- DROP: delete data + schema + indexes + triggers permanently
DROP TABLE OldArchive;`,
    tables: [
      {
        title: 'DELETE vs TRUNCATE vs DROP',
        headers: ['Aspect', 'DELETE', 'TRUNCATE', 'DROP'],
        rows: [
          ['Command Type', 'DML', 'DDL', 'DDL'],
          ['WHERE clause', 'Supported', 'Not supported', 'Not supported'],
          ['Fires Triggers', 'Yes', 'No', 'No'],
          ['Table Schema', 'Kept', 'Kept', 'Removed'],
          ['Speed', 'Slower (row-by-row)', 'Fast (deallocates pages)', 'Fast'],
        ],
      },
    ],
    gotchas: [
      'In PostgreSQL and SQL Server, TRUNCATE can be rolled back inside an explicit transaction; in MySQL DDL implicitly commits.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm'],
  },
  {
    id: 'sql-union-vs-union-all',
    title: 'UNION vs UNION ALL',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'When should you use UNION vs UNION ALL, and what rules must the combined queries follow?',
    shortAnswer: 'UNION removes duplicate rows (sorts/hashes), while UNION ALL keeps all rows including duplicates and is faster.',
    sql: `-- UNION: removes duplicates between current and former staff
SELECT city FROM Employees
UNION
SELECT city FROM Contractors;

-- UNION ALL: keeps duplicates (faster, no deduplication step)
SELECT emp_name FROM FullTimeStaff
UNION ALL
SELECT emp_name FROM Interns;`,
    gotchas: [
      'Both SELECT statements must have the same number of columns and compatible data types.',
      'Prefer UNION ALL when duplicates are impossible or acceptable — it skips the costly deduplication sort.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcl'],
  },
  {
    id: 'sql-dept-highest-salary',
    title: 'Department-Wise Highest Salary',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Return the highest-paid employee(s) in every department.',
    shortAnswer: 'Partition by dept_id with DENSE_RANK() ordered by salary DESC and filter rnk = 1.',
    sql: `WITH DeptRanked AS (
    SELECT d.dept_name,
           e.emp_name,
           e.salary,
           DENSE_RANK() OVER (
               PARTITION BY e.dept_id
               ORDER BY e.salary DESC
           ) AS rnk
    FROM Employees e
    INNER JOIN Departments d ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary
FROM DeptRanked
WHERE rnk = 1;`,
    gotchas: [
      'Using GROUP BY dept_id with non-aggregated emp_name fails in strict SQL mode — use a window function or join back on (dept_id, max_salary).',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'ltimindtree', 'deloitte'],
  },
  {
    id: 'sql-emp-more-than-manager',
    title: 'Employees Earning More Than Their Manager',
    category: 'JOINs',
    difficulty: 'Medium',
    question: 'Using a single Employees(emp_id, emp_name, salary, manager_id) table, list employees who earn more than their manager.',
    shortAnswer: 'Self-join Employees to itself matching e.manager_id = m.emp_id, then filter e.salary > m.salary.',
    sql: `SELECT e.emp_name AS employee,
       e.salary AS emp_salary,
       m.emp_name AS manager,
       m.salary AS mgr_salary
FROM Employees e
INNER JOIN Employees m ON e.manager_id = m.emp_id
WHERE e.salary > m.salary;`,
    gotchas: [
      'INNER JOIN automatically excludes the CEO/top manager whose manager_id is NULL.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'ltimindtree'],
  },
  {
    id: 'sql-like-patterns',
    title: 'Pattern Matching with LIKE & Wildcards',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Write queries using LIKE to match names starting with A, ending with n, or having e as the second letter.',
    shortAnswer: 'Use `%` to match zero or more characters and `_` to match exactly one character.',
    sql: `-- Starts with 'A'
SELECT emp_name FROM Employees WHERE emp_name LIKE 'A%';

-- Ends with 'n'
SELECT emp_name FROM Employees WHERE emp_name LIKE '%n';

-- Second character is 'e'
SELECT emp_name FROM Employees WHERE emp_name LIKE '_e%';

-- Contains 'sh' anywhere
SELECT emp_name FROM Employees WHERE emp_name LIKE '%sh%';`,
    gotchas: [
      'Leading wildcards like `%abc` prevent standard B-Tree index usage and cause full table scans.',
    ],
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
  },
  {
    id: 'sql-keys-normalization',
    title: 'Keys & Normalization (1NF, 2NF, 3NF, BCNF)',
    category: 'Core SQL',
    difficulty: 'Medium',
    question: 'Explain Primary, Foreign, Unique, Candidate, and Super keys, plus the goals of normalization.',
    shortAnswer: 'Normalization eliminates redundant data and update/insert/delete anomalies by splitting tables cleanly across keys.',
    sql: `CREATE TABLE Departments (
    dept_id INT PRIMARY KEY,
    dept_name VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE Employees (
    emp_id INT PRIMARY KEY,
    email VARCHAR(100) NOT NULL UNIQUE,   -- Candidate key
    emp_name VARCHAR(80) NOT NULL,
    dept_id INT,
    CONSTRAINT fk_emp_dept
        FOREIGN KEY (dept_id) REFERENCES Departments(dept_id)
);`,
    tables: [
      {
        title: 'Normal Forms at a Glance',
        headers: ['Form', 'Rule to Satisfy', 'Removes'],
        rows: [
          ['1NF', 'Atomic values, no repeating groups', 'Multi-valued cells'],
          ['2NF', '1NF + no partial dependency on composite PK', 'Partial dependency'],
          ['3NF', '2NF + no transitive dependency (non-key → non-key)', 'Transitive dependency'],
          ['BCNF', 'Every determinant is a candidate key', 'Remaining anomalies'],
        ],
      },
    ],
    gotchas: [
      'A table can have only one PRIMARY KEY (no NULLs allowed), but multiple UNIQUE keys (typically allow NULLs).',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'deloitte'],
  },
  {
    id: 'sql-views-indexes',
    title: 'Views & Indexes (Clustered vs Non-Clustered)',
    category: 'Core SQL',
    difficulty: 'Medium',
    question: 'How do Views improve abstraction, and how do Clustered vs Non-Clustered Indexes speed up queries?',
    shortAnswer: 'A View is a saved virtual query; an Index is a B-Tree lookup structure that accelerates reads at the cost of extra write overhead.',
    sql: `-- View: hides salary column and exposes public directory info
CREATE VIEW PublicEmployeeDirectory AS
SELECT emp_id, emp_name, dept_id
FROM Employees
WHERE status = 'ACTIVE';

-- Query the view like a normal table
SELECT * FROM PublicEmployeeDirectory WHERE dept_id = 10;

-- Non-clustered index to speed up email & department lookups
CREATE INDEX idx_employees_dept ON Employees(dept_id);
CREATE UNIQUE INDEX idx_employees_email ON Employees(email);`,
    tables: [
      {
        title: 'Clustered vs Non-Clustered Index',
        headers: ['Aspect', 'Clustered Index', 'Non-Clustered Index'],
        rows: [
          ['Physical Order', 'Sorts the actual table rows', 'Separate pointer structure'],
          ['Count per table', 'At most 1', 'Multiple allowed'],
          ['Default', 'Usually Primary Key', 'Created explicitly'],
          ['Range Scans', 'Very fast', 'Requires extra lookup'],
        ],
      },
    ],
    gotchas: [
      'Do not index every column — every INSERT/UPDATE/DELETE must also update its indexes.',
    ],
    companies: ['infosys', 'accenture', 'cognizant', 'ltimindtree', 'deloitte', 'tcs'],
  },
  {
    id: 'sql-group-by-aggregates',
    title: 'GROUP BY & Aggregate Functions',
    category: 'Queries & Ranking',
    difficulty: 'Easy',
    question: 'Show total employees, average, minimum, and maximum salary for each department.',
    shortAnswer: 'Group rows by dept_id and use COUNT, SUM, AVG, MIN, and MAX together.',
    sql: `SELECT d.dept_name,
       COUNT(e.emp_id) AS emp_count,
       AVG(e.salary) AS avg_salary,
       MIN(e.salary) AS min_salary,
       MAX(e.salary) AS max_salary
FROM Departments d
LEFT JOIN Employees e ON d.dept_id = e.dept_id
GROUP BY d.dept_name
ORDER BY avg_salary DESC;`,
    gotchas: [
      'Every non-aggregated column in SELECT must also appear in GROUP BY.',
      'Use LEFT JOIN if you also want empty departments (showing count = 0).',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte'],
  },
  {
    id: 'sql-case-when',
    title: 'CASE WHEN (If-Else in SQL)',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Label each employee as High, Medium, or Entry pay based on their salary.',
    shortAnswer: 'Use CASE WHEN … THEN … ELSE … END to create conditional labels or count subsets inside SUM().',
    sql: `SELECT emp_name,
       salary,
       CASE
           WHEN salary >= 80000 THEN 'High'
           WHEN salary >= 50000 THEN 'Medium'
           ELSE 'Entry'
       END AS salary_band
FROM Employees;

-- Bonus: count male & female in one row
SELECT
    SUM(CASE WHEN gender = 'M' THEN 1 ELSE 0 END) AS male_count,
    SUM(CASE WHEN gender = 'F' THEN 1 ELSE 0 END) AS female_count
FROM Employees;`,
    gotchas: [
      'SQL stops checking WHEN clauses at the FIRST match — put the highest/strictest rule first.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'ltimindtree'],
  },
  {
    id: 'sql-string-functions',
    title: 'String Functions (CONCAT, SUBSTRING, TRIM)',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Clean extra spaces, combine first & last name, and mask part of an email address.',
    shortAnswer: 'Use TRIM, UPPER/LOWER, CONCAT, LENGTH, REPLACE, and SUBSTRING to format text in queries.',
    sql: `SELECT
    CONCAT(TRIM(first_name), ' ', TRIM(last_name)) AS full_name,
    UPPER(dept_name) AS dept_upper,
    SUBSTRING(email, 1, 3) AS email_prefix,
    LENGTH(emp_name) AS name_len
FROM Employees;`,
    gotchas: [
      'In SQL Server use LEN() and `+` (or CONCAT); in MySQL and PostgreSQL use LENGTH().',
    ],
    companies: ['tcs', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm'],
  },
  {
    id: 'sql-date-functions',
    title: 'Date Queries (Joined This Year / Last 30 Days)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Find employees who joined in the current year or within the last 30 days.',
    shortAnswer: 'Filter using date comparison functions so indexes still stay fast.',
    sql: `-- MySQL: joined in the last 30 days
SELECT emp_name, join_date
FROM Employees
WHERE join_date >= DATE_SUB(CURDATE(), INTERVAL 30 DAY);

-- Joined in current year (index-friendly range!)
SELECT emp_name, join_date
FROM Employees
WHERE join_date >= '2026-01-01'
  AND join_date <  '2027-01-01';`,
    gotchas: [
      'Wrapping a column in YEAR(join_date) = 2026 can skip the index; a date range keeps it fast.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam'],
  },
  {
    id: 'sql-exists-vs-in',
    title: 'EXISTS vs IN (Subqueries)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'List departments that have at least one employee. When is EXISTS better than IN?',
    shortAnswer: 'EXISTS stops as soon as it finds one match and safely handles NULL values inside the subquery.',
    sql: `-- Using EXISTS (safe with NULLs, often faster on big tables)
SELECT d.dept_name
FROM Departments d
WHERE EXISTS (
    SELECT 1
    FROM Employees e
    WHERE e.dept_id = d.dept_id
);

-- Using IN (clean for small static lists)
SELECT emp_name
FROM Employees
WHERE dept_id IN (10, 20, 30);`,
    gotchas: [
      'NOT IN fails silently (returns 0 rows) if the subquery contains even one NULL. Always prefer NOT EXISTS!',
    ],
    companies: ['epam', 'deloitte', 'infosys', 'accenture', 'cognizant', 'ltimindtree'],
  },
  {
    id: 'sql-rank-comparison',
    title: 'ROW_NUMBER vs RANK vs DENSE_RANK',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Show the exact difference between ROW_NUMBER(), RANK(), and DENSE_RANK() on tied salaries.',
    shortAnswer: 'ROW_NUMBER gives unique numbers (1,2,3,4). RANK skips numbers after ties (1,2,2,4). DENSE_RANK never skips (1,2,2,3).',
    sql: `SELECT emp_name,
       salary,
       ROW_NUMBER() OVER (ORDER BY salary DESC) AS row_num,
       RANK()       OVER (ORDER BY salary DESC) AS rnk,
       DENSE_RANK() OVER (ORDER BY salary DESC) AS dense_rnk
FROM Employees;`,
    tables: [
      {
        title: 'Output on Tied Salaries (90k, 80k, 80k, 70k)',
        headers: ['salary', 'ROW_NUMBER', 'RANK', 'DENSE_RANK'],
        rows: [
          ['90000', '1', '1', '1'],
          ['80000', '2', '2', '2'],
          ['80000', '3', '2', '2'],
          ['70000', '4', '4', '3'],
        ],
      },
    ],
    gotchas: [
      'Always use DENSE_RANK() for "2nd/3rd highest distinct salary" questions.',
    ],
    companies: ['tcs', 'infosys', 'epam', 'accenture', 'cognizant', 'deloitte', 'zoho', 'ltimindtree'],
  },
  {
    id: 'sql-constraints',
    title: 'SQL Constraints (PK, FK, UNIQUE, CHECK, NOT NULL)',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Explain the main table constraints that keep data clean and valid.',
    shortAnswer: 'Constraints stop bad data from entering a table automatically — no extra app code needed.',
    sql: `CREATE TABLE Staff (
    staff_id INT PRIMARY KEY,                  -- Unique + NOT NULL
    email    VARCHAR(100) UNIQUE NOT NULL,     -- No duplicate emails
    age      INT CHECK (age >= 18),            -- Rule check
    status   VARCHAR(20) DEFAULT 'ACTIVE',     -- Auto fallback value
    dept_id  INT REFERENCES Departments(dept_id) -- Must exist in Departments
);`,
    gotchas: [
      'You can only have ONE Primary Key per table, but many UNIQUE and CHECK constraints.',
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-cte-running-total',
    title: 'CTE (WITH) & Running Total',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Write a readable CTE query and calculate a running cumulative sum of monthly sales.',
    shortAnswer: 'A CTE gives a subquery a clean name, and `SUM() OVER (ORDER BY ...)` builds a running total.',
    sql: `-- Running total of sales month by month
WITH MonthlySales AS (
    SELECT sale_month, SUM(amount) AS total
    FROM Sales
    GROUP BY sale_month
)
SELECT sale_month,
       total,
       SUM(total) OVER (ORDER BY sale_month) AS running_total
FROM MonthlySales
ORDER BY sale_month;`,
    gotchas: [
      'A CTE exists only for that single query — unlike a View, it is not saved in the database.',
    ],
    companies: ['epam', 'deloitte', 'accenture', 'infosys', 'cognizant', 'ltimindtree'],
  },
  {
    id: 'sql-lead-lag-mom-growth',
    title: 'LEAD() & LAG() (Month-over-Month Growth)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Compare each month’s revenue with the previous month’s revenue and calculate the month-over-month (MoM) growth percentage.',
    shortAnswer: 'LAG() reads a value from a previous row and LEAD() reads from a following row within the same ordered window — no self-join needed.',
    sql: `-- Compare current month revenue against the previous month using LAG()
WITH MonthlyRevenue AS (
    SELECT sale_month,
           SUM(amount) AS revenue
    FROM Orders
    GROUP BY sale_month
)
SELECT sale_month,
       revenue,
       LAG(revenue, 1) OVER (ORDER BY sale_month) AS prev_month_revenue,
       LEAD(revenue, 1) OVER (ORDER BY sale_month) AS next_month_revenue,
       ROUND(
           (revenue - LAG(revenue, 1) OVER (ORDER BY sale_month)) * 100.0
           / NULLIF(LAG(revenue, 1) OVER (ORDER BY sale_month), 0),
           2
       ) AS mom_growth_pct
FROM MonthlyRevenue
ORDER BY sale_month;`,
    tables: [
      {
        title: 'Sample Output',
        headers: ['sale_month', 'revenue', 'prev_month_revenue', 'mom_growth_pct'],
        rows: [
          ['2026-01', '100000', 'NULL', 'NULL'],
          ['2026-02', '120000', '100000', '20.00'],
          ['2026-03', '108000', '120000', '-10.00'],
        ],
      },
    ],
    gotchas: [
      'LAG() returns NULL on the first row and LEAD() returns NULL on the last row unless you pass a 3rd default argument like LAG(revenue, 1, 0).',
      'Always wrap the denominator in NULLIF(..., 0) to prevent divide-by-zero errors when previous revenue is 0.',
    ],
    companies: ['epam', 'deloitte', 'accenture', 'infosys', 'cognizant', 'ltimindtree', 'zoho'],
  },
  {
    id: 'sql-moving-average',
    title: 'Moving Average (Sliding Window Frame)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Calculate a 3-day moving average of daily sales (current day plus the 2 preceding days).',
    shortAnswer: 'Use AVG() OVER (ORDER BY ... ROWS BETWEEN 2 PRECEDING AND CURRENT ROW) to compute a sliding window average.',
    sql: `-- 3-day rolling average including current day and 2 prior rows
SELECT sale_date,
       daily_sales,
       ROUND(
           AVG(daily_sales) OVER (
               ORDER BY sale_date
               ROWS BETWEEN 2 PRECEDING AND CURRENT ROW
           ),
           2
       ) AS moving_avg_3d
FROM DailySales
ORDER BY sale_date;`,
    altSqlLabel: 'Calendar-Day Window (PostgreSQL RANGE INTERVAL)',
    altSql: `-- True 3-calendar-day window even if some dates are missing
SELECT sale_date,
       daily_sales,
       ROUND(
           AVG(daily_sales) OVER (
               ORDER BY sale_date
               RANGE BETWEEN INTERVAL '2 days' PRECEDING AND CURRENT ROW
           ),
           2
       ) AS calendar_3d_avg
FROM DailySales
ORDER BY sale_date;`,
    gotchas: [
      'ROWS counts physical rows, while RANGE counts logical values/dates — if a date is missing from the table, ROWS 2 PRECEDING can span more than 3 calendar days.',
      'The first 2 rows still compute cleanly using only the available 1 and 2 rows.',
    ],
    companies: ['epam', 'deloitte', 'accenture', 'ltimindtree', 'infosys', 'cognizant'],
  },
  {
    id: 'sql-recursive-cte-hierarchy',
    title: 'Recursive CTE (Org Chart / Employee Hierarchy)',
    category: 'Queries & Ranking',
    difficulty: 'Hard',
    question: 'Given Employees(emp_id, emp_name, manager_id), return each employee’s hierarchy level and full reporting chain starting from the CEO.',
    shortAnswer: 'A WITH RECURSIVE CTE pairs a base (anchor) query for the root row with a UNION ALL recursive step that joins children to parents.',
    sql: `-- Build top-down org chart starting from CEO (manager_id IS NULL)
WITH RECURSIVE OrgChart AS (
    -- Anchor member: top-level root node
    SELECT emp_id,
           emp_name,
           manager_id,
           0 AS depth,
           CAST(emp_name AS VARCHAR(500)) AS path
    FROM Employees
    WHERE manager_id IS NULL

    UNION ALL

    -- Recursive member: find direct reports of previous level
    SELECT e.emp_id,
           e.emp_name,
           e.manager_id,
           oc.depth + 1 AS depth,
           CONCAT(oc.path, ' -> ', e.emp_name) AS path
    FROM Employees e
    INNER JOIN OrgChart oc ON e.manager_id = oc.emp_id
)
SELECT emp_id, emp_name, depth, path
FROM OrgChart
ORDER BY depth, emp_id;`,
    gotchas: [
      'Always use UNION ALL (not UNION) between the anchor and recursive members for performance and SQL standard compliance.',
      'Guard against cyclic manager references in dirty data using a max-depth filter (e.g., WHERE oc.depth < 20) to prevent infinite recursion.',
      'In SQL Server, omit the RECURSIVE keyword — just write WITH OrgChart AS (...).',
    ],
    companies: ['epam', 'zoho', 'deloitte', 'accenture', 'infosys', 'ltimindtree'],
  },
  {
    id: 'sql-correlated-subquery',
    title: 'Correlated Subquery (Above Dept Average)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Find all employees who earn more than the average salary of their own department.',
    shortAnswer: 'A correlated subquery references a column from the outer query (e.dept_id) so it evaluates per row; for large tables, a window function or CTE join is faster.',
    sql: `-- Correlated subquery: inner query depends on outer row's dept_id
SELECT e.emp_name, e.dept_id, e.salary
FROM Employees e
WHERE e.salary > (
    SELECT AVG(e2.salary)
    FROM Employees e2
    WHERE e2.dept_id = e.dept_id
)
ORDER BY e.dept_id, e.salary DESC;`,
    altSqlLabel: 'Faster Window Function Alternative',
    altSql: `-- Single pass over the table using AVG() OVER (PARTITION BY ...)
WITH EmpWithDeptAvg AS (
    SELECT emp_name,
           dept_id,
           salary,
           AVG(salary) OVER (PARTITION BY dept_id) AS dept_avg
    FROM Employees
)
SELECT emp_name, dept_id, salary, ROUND(dept_avg, 2) AS dept_avg
FROM EmpWithDeptAvg
WHERE salary > dept_avg;`,
    gotchas: [
      'Unlike an uncorrelated subquery that runs once, a naive correlated subquery can run once per outer row unless the optimizer decorrelates it.',
      'You cannot run a correlated subquery standalone because it references the outer table alias.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'epam', 'deloitte', 'ltimindtree'],
  },
  {
    id: 'sql-top-n-per-group',
    title: 'Top N Rows per Group (Top 3 per Department)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Return the top 3 highest-paid employees inside each department.',
    shortAnswer: 'Use PARTITION BY dept_id with DENSE_RANK() (for ties) or ROW_NUMBER() (for strictly 3 rows) ordered by salary DESC, then filter <= 3.',
    sql: `-- Top 3 distinct salary ranks per department
WITH RankedByDept AS (
    SELECT d.dept_name,
           e.emp_name,
           e.salary,
           DENSE_RANK() OVER (
               PARTITION BY e.dept_id
               ORDER BY e.salary DESC
           ) AS rnk
    FROM Employees e
    INNER JOIN Departments d ON e.dept_id = d.dept_id
)
SELECT dept_name, emp_name, salary, rnk
FROM RankedByDept
WHERE rnk <= 3
ORDER BY dept_name, rnk, emp_name;`,
    gotchas: [
      'LIMIT 3 only caps the entire result set — it cannot return 3 rows per group without a window function or LATERAL join.',
      'Use ROW_NUMBER() if the interviewer explicitly asks for at most 3 rows per department even when salaries tie; use DENSE_RANK() to include ties.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'epam', 'deloitte', 'ltimindtree', 'zoho'],
  },
  {
    id: 'sql-second-highest-per-dept',
    title: 'Second Highest Salary per Department',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Find the second highest distinct salary in every department (returning NULL if a department has fewer than 2 distinct salaries).',
    shortAnswer: 'Rank salaries per department with DENSE_RANK(), then LEFT JOIN back to Departments (or use MAX with a correlated subquery) so single-salary departments still appear.',
    sql: `-- Shows every department, returning NULL when no 2nd distinct salary exists
WITH DeptSalaryRanks AS (
    SELECT dept_id,
           salary,
           DENSE_RANK() OVER (
               PARTITION BY dept_id
               ORDER BY salary DESC
           ) AS rnk
    FROM Employees
)
SELECT d.dept_name,
       MAX(r.salary) AS second_highest_salary
FROM Departments d
LEFT JOIN DeptSalaryRanks r
    ON d.dept_id = r.dept_id
   AND r.rnk = 2
GROUP BY d.dept_id, d.dept_name
ORDER BY d.dept_name;`,
    altSqlLabel: 'Alternative: Correlated MAX Subquery',
    altSql: `SELECT e.dept_id,
       MAX(e.salary) AS second_highest_salary
FROM Employees e
WHERE e.salary < (
    SELECT MAX(e2.salary)
    FROM Employees e2
    WHERE e2.dept_id = e.dept_id
)
GROUP BY e.dept_id;`,
    gotchas: [
      'A plain WHERE rnk = 2 drops departments that only have one salary level; LEFT JOIN + AND r.rnk = 2 keeps them with NULL.',
      'Using MAX(r.salary) collapses tied 2nd-highest employees into a single value per department.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree', 'epam'],
  },
  {
    id: 'sql-consecutive-days-streaks',
    title: 'Consecutive Days / Active User Streaks (Gaps & Islands)',
    category: 'Queries & Ranking',
    difficulty: 'Hard',
    question: 'Find users who logged in on at least 3 consecutive calendar days.',
    shortAnswer: 'Deduplicate to one row per (user_id, login_date), subtract ROW_NUMBER() days from login_date to form a constant island key, then GROUP BY that key and filter HAVING COUNT(*) >= 3.',
    sql: `-- Gaps-and-Islands pattern: consecutive dates minus row number share the same anchor date
WITH UniqueLogins AS (
    SELECT DISTINCT user_id, login_date
    FROM UserLogins
),
Numbered AS (
    SELECT user_id,
           login_date,
           DATE_SUB(
               login_date,
               INTERVAL ROW_NUMBER() OVER (
                   PARTITION BY user_id
                   ORDER BY login_date
               ) DAY
           ) AS grp_key
    FROM UniqueLogins
)
SELECT user_id,
       MIN(login_date) AS streak_start,
       MAX(login_date) AS streak_end,
       COUNT(*) AS streak_days
FROM Numbered
GROUP BY user_id, grp_key
HAVING COUNT(*) >= 3
ORDER BY user_id, streak_start;`,
    gotchas: [
      'Always deduplicate (user_id, login_date) first — multiple logins on the same day break the ROW_NUMBER offset math.',
      'In PostgreSQL, replace DATE_SUB(..., INTERVAL rn DAY) with login_date - (rn * INTERVAL \'1 day\') or login_date - CAST(rn AS INT).',
    ],
    companies: ['epam', 'zoho', 'deloitte', 'accenture', 'ltimindtree', 'persistent'],
  },
  {
    id: 'sql-pivot-conditional-agg',
    title: 'Pivot Rows to Columns (Conditional Aggregation)',
    category: 'Queries & Ranking',
    difficulty: 'Medium',
    question: 'Transform row-wise quarterly sales into one row per department with Q1, Q2, Q3, and Q4 as separate columns.',
    shortAnswer: 'Combine SUM(CASE WHEN ...) with GROUP BY to pivot rows into columns cleanly across every SQL database.',
    sql: `-- Standard ANSI SQL pivot (works in MySQL, PostgreSQL, SQL Server, Oracle)
SELECT dept_id,
       SUM(CASE WHEN quarter = 'Q1' THEN revenue ELSE 0 END) AS q1_revenue,
       SUM(CASE WHEN quarter = 'Q2' THEN revenue ELSE 0 END) AS q2_revenue,
       SUM(CASE WHEN quarter = 'Q3' THEN revenue ELSE 0 END) AS q3_revenue,
       SUM(CASE WHEN quarter = 'Q4' THEN revenue ELSE 0 END) AS q4_revenue,
       SUM(revenue) AS total_revenue
FROM QuarterlySales
GROUP BY dept_id
ORDER BY dept_id;`,
    tables: [
      {
        title: 'Pivoted Output Example',
        headers: ['dept_id', 'q1_revenue', 'q2_revenue', 'q3_revenue', 'q4_revenue', 'total_revenue'],
        rows: [
          ['10', '45000', '52000', '48000', '61000', '206000'],
          ['20', '30000', '0', '35000', '40000', '105000'],
        ],
      },
    ],
    gotchas: [
      'Use ELSE 0 for sums so missing quarters show 0 instead of NULL; for COUNT-like behavior use COUNT(CASE WHEN cond THEN 1 END) without ELSE 0.',
      'PostgreSQL also offers the shorthand SUM(revenue) FILTER (WHERE quarter = \'Q1\').',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'ltimindtree'],
  },
  {
    id: 'sql-customers-never-ordered',
    title: 'Find Customers Who Never Ordered (Anti-Join)',
    category: 'JOINs',
    difficulty: 'Easy',
    question: 'Return all customers who have zero matching records in the Orders table.',
    shortAnswer: 'Use a LEFT JOIN and filter WHERE o.order_id IS NULL, or use NOT EXISTS — both safely handle NULLs.',
    sql: `-- Method 1: LEFT JOIN anti-join (very readable and fast)
SELECT c.customer_id, c.customer_name
FROM Customers c
LEFT JOIN Orders o ON c.customer_id = o.customer_id
WHERE o.order_id IS NULL;

-- Method 2: NOT EXISTS (guaranteed safe even if Orders.customer_id has NULLs)
SELECT c.customer_id, c.customer_name
FROM Customers c
WHERE NOT EXISTS (
    SELECT 1
    FROM Orders o
    WHERE o.customer_id = c.customer_id
);`,
    gotchas: [
      'Avoid WHERE customer_id NOT IN (SELECT customer_id FROM Orders) — if even one order has a NULL customer_id, the query returns 0 rows.',
      'In the LEFT JOIN anti-join, check the primary key (o.order_id IS NULL) rather than a nullable column like o.notes IS NULL.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte', 'ltimindtree'],
  },
  {
    id: 'sql-left-join-where-vs-on',
    title: 'LEFT JOIN: Filtering in ON vs WHERE Clause',
    category: 'JOINs',
    difficulty: 'Medium',
    question: 'List every customer along with their 2026 orders only (keeping customers who placed no orders in 2026). Why does WHERE YEAR(o.order_date) = 2026 break this?',
    shortAnswer: 'Conditions on the right table inside ON filter which rows match while keeping all left rows; conditions inside WHERE run after the join and discard unmatched NULL rows.',
    sql: `-- CORRECT: filter right-table condition inside ON to preserve all customers
SELECT c.customer_name,
       o.order_id,
       o.order_date
FROM Customers c
LEFT JOIN Orders o
    ON c.customer_id = o.customer_id
   AND o.order_date >= '2026-01-01'
   AND o.order_date <  '2027-01-01';

-- WRONG (behaves like INNER JOIN — drops customers with 0 orders in 2026!):
-- SELECT c.customer_name, o.order_id
-- FROM Customers c
-- LEFT JOIN Orders o ON c.customer_id = o.customer_id
-- WHERE o.order_date >= '2026-01-01' AND o.order_date < '2027-01-01';`,
    gotchas: [
      'Any non-NULL predicate on the right table in WHERE turns a LEFT JOIN into an INNER JOIN silently.',
      'Conversely, put filters on the LEFT table (e.g., WHERE c.status = \'ACTIVE\') inside WHERE so inactive customers are excluded.',
    ],
    companies: ['epam', 'deloitte', 'accenture', 'infosys', 'cognizant', 'ltimindtree', 'zoho'],
  },
  {
    id: 'sql-multi-table-join',
    title: 'Joining 3+ Tables (Customers, Orders & Products)',
    category: 'JOINs',
    difficulty: 'Easy',
    question: 'Write a query across Customers, Orders, OrderItems, and Products to calculate total spend per customer on Electronics.',
    shortAnswer: 'Chain JOINs along foreign key links one table at a time, filter rows, then aggregate with GROUP BY.',
    sql: `SELECT c.customer_name,
       COUNT(DISTINCT o.order_id) AS order_count,
       SUM(oi.quantity * oi.unit_price) AS total_electronics_spend
FROM Customers c
INNER JOIN Orders o
    ON c.customer_id = o.customer_id
INNER JOIN OrderItems oi
    ON o.order_id = oi.order_id
INNER JOIN Products p
    ON oi.product_id = p.product_id
WHERE p.category = 'Electronics'
GROUP BY c.customer_id, c.customer_name
ORDER BY total_electronics_spend DESC;`,
    gotchas: [
      'Always use COUNT(DISTINCT o.order_id) when joining Orders to OrderItems — otherwise an order with 3 items is counted 3 times.',
      'Group by c.customer_id as well as c.customer_name so two different customers with the same name are not merged.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'hexaware', 'mphasis'],
  },
  {
    id: 'sql-self-join-pairs',
    title: 'Self Join for Same-City / Unique Peer Pairs',
    category: 'JOINs',
    difficulty: 'Medium',
    question: 'Find all unique pairs of employees who work in the same city without pairing anyone with themselves or duplicating (A, B) and (B, A).',
    shortAnswer: 'Self-join Employees e1 and e2 on equal city AND e1.emp_id < e2.emp_id to remove self-pairs and reversed duplicates in one condition.',
    sql: `-- e1.emp_id < e2.emp_id prevents both (A, A) and mirror pair (B, A)
SELECT e1.emp_name AS emp_1,
       e2.emp_name AS emp_2,
       e1.city
FROM Employees e1
INNER JOIN Employees e2
    ON e1.city = e2.city
   AND e1.emp_id < e2.emp_id
ORDER BY e1.city, e1.emp_name, e2.emp_name;`,
    gotchas: [
      'Using != instead of < removes self-pairs (A, A) but still leaves both (A, B) and (B, A) in the output.',
      'Self joins are also used for comparing consecutive rows when window functions are unavailable.',
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'zoho', 'deloitte', 'epam'],
  },
  {
    id: 'sql-full-outer-reconcile',
    title: 'Reconciling Two Tables (FULL OUTER JOIN & MySQL Emulation)',
    category: 'JOINs',
    difficulty: 'Medium',
    question: 'Compare SourceAccounts and TargetAccounts to report rows missing on either side or having mismatched balances.',
    shortAnswer: 'Use FULL OUTER JOIN (or LEFT JOIN UNION RIGHT JOIN in MySQL) and classify each row with CASE WHEN.',
    sql: `-- ANSI SQL / PostgreSQL / SQL Server
SELECT COALESCE(s.account_id, t.account_id) AS account_id,
       s.balance AS source_balance,
       t.balance AS target_balance,
       CASE
           WHEN s.account_id IS NULL THEN 'Missing in Source'
           WHEN t.account_id IS NULL THEN 'Missing in Target'
           WHEN s.balance <> t.balance
                OR (s.balance IS NULL AND t.balance IS NOT NULL)
                OR (s.balance IS NOT NULL AND t.balance IS NULL)
               THEN 'Amount Mismatch'
           ELSE 'Matched'
       END AS recon_status
FROM SourceAccounts s
FULL OUTER JOIN TargetAccounts t
    ON s.account_id = t.account_id
WHERE s.account_id IS NULL
   OR t.account_id IS NULL
   OR s.balance <> t.balance
   OR (s.balance IS NULL AND t.balance IS NOT NULL)
   OR (s.balance IS NOT NULL AND t.balance IS NULL);`,
    altSqlLabel: 'MySQL Emulation (LEFT JOIN UNION RIGHT JOIN)',
    altSql: `SELECT s.account_id, s.balance AS source_balance, t.balance AS target_balance
FROM SourceAccounts s
LEFT JOIN TargetAccounts t ON s.account_id = t.account_id
WHERE t.account_id IS NULL OR NOT (s.balance <=> t.balance)

UNION

SELECT t.account_id, s.balance AS source_balance, t.balance AS target_balance
FROM SourceAccounts s
RIGHT JOIN TargetAccounts t ON s.account_id = t.account_id
WHERE s.account_id IS NULL;`,
    gotchas: [
      'Use UNION (not UNION ALL) when emulating FULL OUTER JOIN so matched rows are not duplicated — or filter the second branch with WHERE s.account_id IS NULL and use UNION ALL for speed.',
      'Direct comparison s.balance <> t.balance evaluates to UNKNOWN if one balance is NULL; use IS DISTINCT FROM (PostgreSQL) or COALESCE.',
    ],
    companies: ['deloitte', 'accenture', 'infosys', 'cognizant', 'epam', 'ltimindtree', 'capgemini'],
  },
  {
    id: 'sql-not-in-null-trap',
    title: 'The NOT IN with NULL Trap vs NOT EXISTS',
    category: 'NULL Handling',
    difficulty: 'Medium',
    question: 'Why does `WHERE emp_id NOT IN (SELECT manager_id FROM Employees)` often return zero rows, and how do you fix it?',
    shortAnswer: 'x NOT IN (1, 2, NULL) expands to x != 1 AND x != 2 AND x != NULL, which becomes UNKNOWN and filters out every row. Use NOT EXISTS or filter out NULLs.',
    sql: `-- BROKEN when any row has manager_id IS NULL (returns 0 rows!)
-- SELECT emp_name FROM Employees
-- WHERE emp_id NOT IN (SELECT manager_id FROM Employees);

-- FIX 1 (Best): NOT EXISTS handles NULLs safely
SELECT e.emp_name
FROM Employees e
WHERE NOT EXISTS (
    SELECT 1
    FROM Employees sub
    WHERE sub.manager_id = e.emp_id
);

-- FIX 2: Explicitly exclude NULL inside the subquery
SELECT emp_name
FROM Employees
WHERE emp_id NOT IN (
    SELECT manager_id
    FROM Employees
    WHERE manager_id IS NOT NULL
);`,
    gotchas: [
      'IN (1, 2, NULL) still returns matches for 1 and 2 because OR with UNKNOWN keeps TRUE — only NOT IN breaks completely.',
      'In interviews, always mention three-valued logic (TRUE, FALSE, UNKNOWN) when explaining this trap.',
    ],
    companies: ['epam', 'deloitte', 'infosys', 'accenture', 'cognizant', 'ltimindtree', 'zoho', 'tcs'],
  },
  {
    id: 'sql-null-sorting-grouping',
    title: 'NULL Behavior in ORDER BY, GROUP BY & JOIN',
    category: 'NULL Handling',
    difficulty: 'Medium',
    question: 'How do ORDER BY, GROUP BY, DISTINCT, and JOIN treat NULL values, and how do you control whether NULLs appear first or last?',
    shortAnswer: 'GROUP BY and DISTINCT treat all NULLs as one group, JOINs never match NULL = NULL, and ORDER BY placement varies by database (use NULLS FIRST / NULLS LAST).',
    sql: `-- 1. Control NULL placement explicitly (PostgreSQL / Oracle)
SELECT emp_name, bonus
FROM Employees
ORDER BY bonus DESC NULLS LAST;

-- 2. Portable NULLS LAST trick (works in MySQL & SQL Server too)
SELECT emp_name, bonus
FROM Employees
ORDER BY CASE WHEN bonus IS NULL THEN 1 ELSE 0 END ASC,
         bonus DESC;

-- 3. GROUP BY merges all NULL dept_id rows into a single group
SELECT dept_id, COUNT(*) AS emp_count
FROM Employees
GROUP BY dept_id;`,
    tables: [
      {
        title: 'How Clauses Treat NULLs',
        headers: ['Clause', 'NULL Behavior'],
        rows: [
          ['WHERE / ON (=)', 'NULL = NULL is UNKNOWN (never matches)'],
          ['GROUP BY / DISTINCT', 'All NULLs are grouped as equal (1 bucket)'],
          ['ORDER BY (MySQL / SQL Server)', 'NULLs sort lowest (first on ASC, last on DESC)'],
          ['ORDER BY (PostgreSQL / Oracle)', 'NULLs sort highest (last on ASC, first on DESC)'],
        ],
      },
    ],
    gotchas: [
      'Because MySQL and PostgreSQL disagree on default NULL sort order, always specify NULLS LAST or the CASE WHEN pattern for deterministic pagination.',
      'JOINing two tables on nullable columns skips rows where both sides are NULL unless you use a NULL-safe operator (`<=>` in MySQL, `IS NOT DISTINCT FROM` in PostgreSQL).',
    ],
    companies: ['epam', 'deloitte', 'infosys', 'accenture', 'cognizant', 'ltimindtree'],
  },
  {
    id: 'sql-user-defined-functions',
    title: 'User-Defined Functions (Scalar & Deterministic)',
    category: 'Procedures & Triggers',
    difficulty: 'Medium',
    question: 'Write a scalar User-Defined Function (UDF) that calculates annual bonus by salary band and call it inside a SELECT query.',
    shortAnswer: 'A UDF returns a single value (or table), can be called inside SELECT/WHERE expressions, and should be marked DETERMINISTIC when identical inputs always produce the same output.',
    sql: `-- MySQL Scalar Function: compute annual bonus based on salary
DELIMITER //
CREATE FUNCTION CalcAnnualBonus(p_salary DECIMAL(10, 2))
RETURNS DECIMAL(10, 2)
DETERMINISTIC
BEGIN
    IF p_salary >= 100000 THEN
        RETURN p_salary * 0.15;
    ELSEIF p_salary >= 60000 THEN
        RETURN p_salary * 0.10;
    ELSE
        RETURN p_salary * 0.05;
    END IF;
END //
DELIMITER ;

-- Reusable directly inside SELECT / ORDER BY
SELECT emp_name,
       salary,
       CalcAnnualBonus(salary) AS annual_bonus
FROM Employees
ORDER BY annual_bonus DESC;`,
    gotchas: [
      'Unlike stored procedures, functions cannot run COMMIT/ROLLBACK and are invoked inside SQL expressions rather than via CALL.',
      'Calling a heavy UDF inside a WHERE clause on millions of rows runs it row-by-row and can prevent index usage — inline simple logic with CASE WHEN when performance matters.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte'],
  },
  {
    id: 'sql-cursors-vs-set-based',
    title: 'SQL Cursors vs Set-Based Queries',
    category: 'Procedures & Triggers',
    difficulty: 'Hard',
    question: 'What is a cursor in SQL? Show the 4-step cursor lifecycle and explain why set-based queries are usually preferred.',
    shortAnswer: 'A cursor iterates through a query result set one row at a time (DECLARE → OPEN → FETCH → CLOSE). Use it only when row-by-row procedural logic cannot be expressed as a set-based SQL statement.',
    sql: `-- MySQL Cursor example inside a stored procedure
DELIMITER //
CREATE PROCEDURE NotifyLowStock()
BEGIN
    DECLARE done INT DEFAULT 0;
    DECLARE v_prod_id INT;
    DECLARE cur_low CURSOR FOR
        SELECT product_id FROM Products WHERE stock_qty < 10;
    DECLARE CONTINUE HANDLER FOR NOT FOUND SET done = 1;

    OPEN cur_low;
    read_loop: LOOP
        FETCH cur_low INTO v_prod_id;
        IF done = 1 THEN
            LEAVE read_loop;
        END IF;
        INSERT INTO RestockAlerts (product_id, alert_msg)
        VALUES (v_prod_id, 'Low stock warning');
    END LOOP;
    CLOSE cur_low;
END //
DELIMITER ;`,
    altSqlLabel: 'Preferred Set-Based Replacement (Much Faster)',
    altSql: `-- Single bulk operation — zero cursor overhead!
INSERT INTO RestockAlerts (product_id, alert_msg)
SELECT product_id, 'Low stock warning'
FROM Products
WHERE stock_qty < 10;`,
    gotchas: [
      'Cursors process rows sequentially and hold locks longer, making them dramatically slower than set-based INSERT INTO ... SELECT or UPDATE statements.',
      'Always CLOSE (and in SQL Server, DEALLOCATE) cursors to avoid memory leaks inside database sessions.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm'],
  },
  {
    id: 'sql-transactions-acid',
    title: 'Transactions (COMMIT, ROLLBACK, SAVEPOINT) & ACID',
    category: 'Core SQL',
    difficulty: 'Medium',
    question: 'Write a bank transfer using a SQL transaction with SAVEPOINT and explain the four ACID properties.',
    shortAnswer: 'A transaction groups multiple statements into one all-or-nothing unit: COMMIT saves all changes permanently, ROLLBACK undoes them, and SAVEPOINT rolls back only part of the transaction.',
    sql: `-- Atomic money transfer between two accounts
START TRANSACTION;  -- (Use BEGIN; in PostgreSQL, BEGIN TRANSACTION; in SQL Server)

UPDATE Accounts SET balance = balance - 5000 WHERE account_id = 101;
UPDATE Accounts SET balance = balance + 5000 WHERE account_id = 202;

-- Optional checkpoint for partial rollback
SAVEPOINT after_transfer;

INSERT INTO TransferLog (from_id, to_id, amount)
VALUES (101, 202, 5000);

-- Undo only the log insert if needed, keeping the transfer
-- ROLLBACK TO SAVEPOINT after_transfer;

-- Persist everything safely
COMMIT;

-- Or cancel the entire transaction on error:
-- ROLLBACK;`,
    tables: [
      {
        title: 'ACID Properties Summary',
        headers: ['Property', 'Meaning', 'Real-World Example'],
        rows: [
          ['Atomicity', 'All or nothing', 'Debit and credit both succeed or both revert'],
          ['Consistency', 'Constraints stay valid', 'Balance never violates CHECK (balance >= 0)'],
          ['Isolation', 'Concurrent txns stay safe', 'Two ATMs cannot double-spend the same ₹5,000'],
          ['Durability', 'Survives crashes', 'Committed transfer stays after power loss'],
        ],
      },
    ],
    gotchas: [
      'In MySQL, DDL statements (CREATE, ALTER, DROP, TRUNCATE) trigger an implicit COMMIT before running — you cannot roll them back.',
      'Keep transactions short to avoid lock contention and deadlocks.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte', 'epam', 'zoho', 'ltimindtree'],
  },
  {
    id: 'sql-materialized-views',
    title: 'Regular View vs Materialized View',
    category: 'Core SQL',
    difficulty: 'Medium',
    question: 'What is the difference between a standard View and a Materialized View? When should you refresh a Materialized View?',
    shortAnswer: 'A regular View stores only the query definition and re-runs it on every read; a Materialized View physically caches the query results on disk for fast analytics reads.',
    sql: `-- PostgreSQL Materialized View: caches heavy monthly report
CREATE MATERIALIZED VIEW mv_monthly_sales AS
SELECT DATE_TRUNC('month', order_date) AS sale_month,
       dept_id,
       SUM(amount) AS total_sales,
       COUNT(*) AS order_count
FROM Orders
GROUP BY 1, 2;

-- Add an index directly on the materialized view for instant lookups
CREATE UNIQUE INDEX idx_mv_monthly_sales
    ON mv_monthly_sales (sale_month, dept_id);

-- Refresh cached data on a schedule (CONCURRENTLY allows reads during refresh)
REFRESH MATERIALIZED VIEW CONCURRENTLY mv_monthly_sales;`,
    tables: [
      {
        title: 'View vs Materialized View',
        headers: ['Feature', 'Regular View', 'Materialized View'],
        rows: [
          ['Stores Data?', 'No (virtual query only)', 'Yes (physically stored on disk)'],
          ['Data Freshness', 'Always real-time', 'Stale until refreshed'],
          ['Read Performance', 'Re-executes underlying query', 'Very fast (precomputed)'],
          ['Can Be Indexed?', 'Usually No', 'Yes'],
          ['Best For', 'Security & query abstraction', 'BI dashboards & heavy aggregations'],
        ],
      },
    ],
    gotchas: [
      'REFRESH MATERIALIZED VIEW CONCURRENTLY in PostgreSQL requires a UNIQUE index on the materialized view.',
      'MySQL does not have native CREATE MATERIALIZED VIEW — developers emulate it with a summary table updated by scheduled jobs or triggers.',
    ],
    companies: ['epam', 'deloitte', 'accenture', 'infosys', 'cognizant', 'ltimindtree', 'persistent'],
  },
  {
    id: 'sql-date-diff-formatting',
    title: 'Date Difference, Extraction & Formatting',
    category: 'Core SQL',
    difficulty: 'Easy',
    question: 'Calculate employee tenure in days/years, extract year and month from a date, and format dates as readable strings.',
    shortAnswer: 'Use DATEDIFF / TIMESTAMPDIFF to measure intervals, EXTRACT() to pull date parts, and DATE_FORMAT / TO_CHAR to format output strings.',
    sql: `-- MySQL: compute tenure, extract parts, and format dates
SELECT emp_name,
       join_date,
       DATEDIFF(CURDATE(), join_date) AS days_with_company,
       TIMESTAMPDIFF(YEAR, join_date, CURDATE()) AS completed_years,
       EXTRACT(YEAR FROM join_date) AS join_year,
       EXTRACT(MONTH FROM join_date) AS join_month,
       DATE_FORMAT(join_date, '%d %b %Y') AS formatted_date
FROM Employees;`,
    altSqlLabel: 'PostgreSQL Equivalents',
    altSql: `SELECT emp_name,
       join_date,
       (CURRENT_DATE - join_date) AS days_with_company,
       EXTRACT(YEAR FROM AGE(CURRENT_DATE, join_date)) AS completed_years,
       TO_CHAR(join_date, 'DD Mon YYYY') AS formatted_date
FROM Employees;`,
    gotchas: [
      'MySQL DATEDIFF(a, b) returns a - b in days (newest first), whereas SQL Server DATEDIFF(day, start, end) puts oldest first.',
      'Subtracting YEAR(CURDATE()) - YEAR(join_date) overcounts tenure before the work anniversary — use TIMESTAMPDIFF(YEAR, ...) or AGE() instead.',
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'deloitte'],
  },
];
