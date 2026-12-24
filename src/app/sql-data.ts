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

-- 2. Delete duplicates keeping the lowest user_id (PostgreSQL / MySQL 8+)
WITH RankedUsers AS (
    SELECT user_id,
           ROW_NUMBER() OVER (PARTITION BY email ORDER BY user_id) AS rn
    FROM Users
)
DELETE FROM Users
WHERE user_id IN (SELECT user_id FROM RankedUsers WHERE rn > 1);`,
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
];
