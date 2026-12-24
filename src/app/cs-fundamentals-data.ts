export type CsSubject = 'os' | 'dbms' | 'networks' | 'oop';

export interface CsComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface CsConcept {
  id: string;
  subject: CsSubject;
  title: string;
  summary: string;
  keyPoints: string[];
  table?: CsComparisonTable;
  codeSnippet?: {
    label: string;
    code: string;
  };
  interviewQA: Array<{
    q: string;
    a: string;
  }>;
  companies: string[];
}

export interface QuizQuestion {
  id: string;
  subject: CsSubject | 'sql';
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export const CS_SUBJECTS: Array<{
  id: CsSubject;
  label: string;
  shortLabel: string;
  icon: string;
  description: string;
}> = [
  {
    id: 'os',
    label: 'Operating Systems',
    shortLabel: 'OS',
    icon: '⚙',
    description: 'Processes, threads, scheduling, deadlocks, memory, paging, IPC, and system calls.',
  },
  {
    id: 'dbms',
    label: 'Database Systems',
    shortLabel: 'DBMS',
    icon: '⛁',
    description: 'ACID, normalization, keys, locking, ER modeling, indexing, OLTP/OLAP, and SQL vs NoSQL.',
  },
  {
    id: 'networks',
    label: 'Computer Networks',
    shortLabel: 'Networks',
    icon: '◎',
    description: 'OSI & TCP/IP, TCP vs UDP, HTTP/S, DNS, subnetting, devices, TLS, email/file protocols, and REST.',
  },
  {
    id: 'oop',
    label: 'Object-Oriented Programming',
    shortLabel: 'OOP',
    icon: '◇',
    description: '4 pillars, overloading vs overriding, abstract classes vs interfaces, and constructors.',
  },
];

export const CS_CONCEPTS: CsConcept[] = [
  // ================= OPERATING SYSTEMS (12) =================
  {
    id: 'os-process-thread',
    subject: 'os',
    title: 'Process vs Thread & Context Switching',
    summary: 'A process is an independent program in execution with its own memory space; a thread is the smallest unit of execution inside a process that shares its memory.',
    keyPoints: [
      'Each process has its own PCB (Process Control Block), code, data, heap, and stack.',
      'Threads inside the same process share code, data, and heap, but each keeps its own stack and registers.',
      'Context switching between threads is faster than between processes because address space does not change.',
      'A crash in one thread can bring down its entire process; isolated processes protect each other.',
    ],
    table: {
      title: 'Process vs Thread',
      headers: ['Feature', 'Process', 'Thread'],
      rows: [
        ['Memory Space', 'Isolated per process', 'Shared within process (own stack)'],
        ['Creation Overhead', 'Heavy / slower', 'Lightweight / faster'],
        ['Communication', 'IPC (pipes, sockets, shared mem)', 'Direct via shared memory'],
        ['Fault Isolation', 'High', 'Low'],
      ],
    },
    interviewQA: [
      {
        q: 'Why do browsers often run each tab in a separate process?',
        a: 'For fault isolation and security — if one tab crashes or freezes, other tabs keep running safely.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'deloitte', 'epam'],
  },
  {
    id: 'os-cpu-scheduling',
    subject: 'os',
    title: 'CPU Scheduling Algorithms',
    summary: 'The OS scheduler picks which ready process runs on the CPU next to maximize utilization and minimize waiting and turnaround times.',
    keyPoints: [
      'FCFS (First-Come, First-Served): non-preemptive queue; simple but suffers from the Convoy Effect.',
      'SJF (Shortest Job First): optimal average waiting time, can cause starvation for long jobs.',
      'Round Robin (RR): preemptive with fixed time quantum; ideal for interactive time-sharing systems.',
      'Priority Scheduling: runs highest priority first; aging prevents starvation.',
      'Multilevel Feedback Queue (MLFQ): dynamically moves processes between priority queues based on CPU burst behavior.',
    ],
    table: {
      title: 'Key Scheduling Metrics',
      headers: ['Metric', 'Formula'],
      rows: [
        ['Turnaround Time (TAT)', 'Completion Time − Arrival Time'],
        ['Waiting Time (WT)', 'Turnaround Time − Burst Time'],
        ['Response Time (RT)', 'First CPU Start Time − Arrival Time'],
      ],
    },
    interviewQA: [
      {
        q: 'What happens if the Round Robin time quantum is too large or too small?',
        a: 'Too large degrades into FCFS; too small causes excessive context-switching overhead.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'techm', 'persistent'],
  },
  {
    id: 'os-deadlock',
    subject: 'os',
    title: 'Deadlock (4 Coffman Conditions)',
    summary: 'A deadlock happens when two or more processes wait forever for resources held by each other.',
    keyPoints: [
      'Mutual Exclusion: at least one resource is non-shareable.',
      'Hold and Wait: a process holds one resource while waiting for another.',
      'No Preemption: resources cannot be forcibly taken away.',
      'Circular Wait: a closed cycle of processes waiting on each other exists.',
      'Prevention breaks at least one condition (e.g., global lock ordering breaks Circular Wait). Avoidance uses Banker’s Algorithm.',
    ],
    interviewQA: [
      {
        q: 'What is the difference between deadlock and starvation?',
        a: 'In deadlock nobody progresses at all; in starvation a low-priority process is indefinitely delayed while others keep progressing.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'ltimindtree', 'epam', 'zoho'],
  },
  {
    id: 'os-memory-management',
    subject: 'os',
    title: 'Paging, Virtual Memory & TLB',
    summary: 'Virtual memory lets programs use more logical memory than physically installed RAM by swapping pages between RAM and disk.',
    keyPoints: [
      'Paging divides logical memory into fixed-size Pages and physical RAM into matching Frames — avoids external fragmentation.',
      'Page Table maps virtual pages to physical frames; TLB (Translation Lookaside Buffer) caches recent translations for speed.',
      'Page Fault occurs when a referenced page is not in RAM and must be loaded from disk.',
      'Demand Paging loads pages into memory only when they are actually accessed.',
    ],
    interviewQA: [
      {
        q: 'Paging vs Segmentation?',
        a: 'Paging splits memory into fixed-size blocks (eliminates external fragmentation); segmentation splits by logical units like functions/arrays (visible to programmer).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'hcl', 'epam', 'zoho'],
  },
  {
    id: 'os-synchronization',
    subject: 'os',
    title: 'Process Synchronization (Mutex vs Semaphore)',
    summary: 'Synchronization prevents race conditions when multiple threads access shared data inside a critical section.',
    keyPoints: [
      'Race Condition: outcome depends on unpredictable thread execution order.',
      'Critical Section requirements: Mutual Exclusion, Progress, and Bounded Waiting.',
      'Mutex (Mutual Exclusion lock): binary ownership — only the thread that locked it can unlock it.',
      'Semaphore: signaling counter (wait/P and signal/V) that allows up to N threads into a resource pool.',
    ],
    interviewQA: [
      {
        q: 'Can a semaphore replace a mutex?',
        a: 'A binary semaphore looks similar, but it has no ownership rule — any thread can call signal(), whereas only the locking thread unlocks a mutex.',
      },
    ],
    companies: ['infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree', 'epam', 'persistent'],
  },
  {
    id: 'os-memory-layout',
    subject: 'os',
    title: 'Process Memory Layout (Stack vs Heap)',
    summary: 'When a program runs, the OS organizes its virtual address space into Text, Data, BSS, Heap, and Stack segments.',
    keyPoints: [
      'Text (Code) segment: read-only compiled machine instructions.',
      'Data & BSS segments: initialized and uninitialized global/static variables.',
      'Heap: dynamically allocated memory (malloc / new); grows upward, managed by programmer or GC.',
      'Stack: function call frames, local variables, return addresses; grows downward, fast LIFO allocation.',
    ],
    table: {
      title: 'Stack vs Heap Memory',
      headers: ['Aspect', 'Stack', 'Heap'],
      rows: [
        ['Allocation', 'Automatic (compile/call time)', 'Dynamic (runtime)'],
        ['Speed', 'Very fast (pointer bump)', 'Slower (bookkeeping/GC)'],
        ['Lifetime', 'Ends when function returns', 'Until freed / GC runs'],
        ['Typical Error', 'Stack Overflow (deep recursion)', 'Memory Leak / OutOfMemory'],
      ],
    },
    interviewQA: [
      {
        q: 'Why does infinite recursion cause a Stack Overflow?',
        a: 'Every recursive call pushes a new stack frame until the fixed stack segment runs out of space.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'tcs', 'infosys', 'cognizant'],
  },
  {
    id: 'os-system-calls',
    subject: 'os',
    title: 'System Calls, Kernel Mode & Interrupts',
    summary: 'User programs cannot touch hardware directly — they switch from User Mode to Kernel Mode via System Calls to request OS services.',
    keyPoints: [
      'User Mode: restricted privileges so buggy apps cannot crash the OS or read other processes’ memory.',
      'Kernel Mode: full access to CPU instructions, memory, and hardware devices.',
      'Common System Call categories: Process control (fork, exec), File I/O (open, read, write), Device, Info, and IPC.',
      'Interrupts (hardware/software signals) let devices notify the CPU asynchronously instead of busy-waiting.',
    ],
    interviewQA: [
      {
        q: 'What is the difference between a library call like printf() and a system call like write()?',
        a: 'printf() runs in user space with buffering and eventually invokes the write() system call to ask the kernel to output bytes.',
      },
    ],
    companies: ['tcs', 'infosys', 'hcl', 'epam', 'zoho', 'hexaware'],
  },
  {
    id: 'os-fork-zombie-orphan',
    subject: 'os',
    title: 'Process States, fork(), Zombie & Orphan Processes',
    summary: 'A process moves across New, Ready, Running, Waiting, and Terminated states. Understanding child-parent lifecycles is a classic interview question.',
    keyPoints: [
      'fork() duplicates the calling process; returns 0 to the child and the child’s PID to the parent.',
      'Zombie Process: child has finished executing, but its exit status remains in the process table because parent has not called wait().',
      'Orphan Process: parent terminated before child; OS re-parents the child to init / systemd (PID 1).',
      'Daemon Process: background service running continuously without a controlling terminal.',
    ],
    interviewQA: [
      {
        q: 'How many times does "Hi" print if fork() is called twice in a row?',
        a: 'Each fork() doubles the number of processes: 2² = 4 processes exist, so "Hi" prints 4 times.',
      },
    ],
    companies: ['zoho', 'epam', 'tcs', 'wipro', 'hcl', 'persistent'],
  },
  {
    id: 'os-fragmentation',
    subject: 'os',
    title: 'Internal vs External Fragmentation',
    summary: 'Fragmentation wastes memory inside or between allocated blocks and directly explains why OSes use paging.',
    keyPoints: [
      'Internal Fragmentation: wasted space INSIDE an allocated block (e.g., allocating a 4 KB page for a 1.5 KB request wastes 2.5 KB).',
      'External Fragmentation: enough total free memory exists, but it is split into small non-contiguous holes.',
      'Compaction fixes external fragmentation by shuffling allocated memory together, but is expensive.',
      'Paging eliminates external fragmentation (fixed frame size) at the cost of small internal fragmentation on the last page.',
    ],
    interviewQA: [
      {
        q: 'Which fragmentation happens in Paging vs Segmentation?',
        a: 'Paging suffers from internal fragmentation (last page only); segmentation suffers from external fragmentation.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'capgemini', 'hcl', 'mphasis'],
  },
  {
    id: 'os-page-replacement',
    subject: 'os',
    title: 'Page Replacement, Thrashing & Belady’s Anomaly',
    summary: 'When RAM is full during a page fault, the OS must pick a victim page to evict using a page replacement policy.',
    keyPoints: [
      'FIFO: evicts the oldest loaded page — simple, but suffers from Belady’s Anomaly (more frames can cause MORE page faults!).',
      'LRU (Least Recently Used): evicts the page unused for the longest time — strong practical default.',
      'Optimal (Belady’s): evicts the page used farthest in the future — impossible online, used as benchmark.',
      'Thrashing: excessive page faults cause CPU to spend more time swapping than executing.',
    ],
    interviewQA: [
      {
        q: 'Does LRU suffer from Belady’s Anomaly?',
        a: 'No — LRU and Optimal are stack algorithms, so adding more frames never increases page faults.',
      },
    ],
    companies: ['infosys', 'cognizant', 'epam', 'zoho', 'ltimindtree', 'persistent'],
  },
  {
    id: 'os-disk-scheduling',
    subject: 'os',
    title: 'Disk Scheduling Algorithms',
    summary: 'Disk scheduling orders pending I/O requests to minimize disk arm seek time and avoid starving far-away tracks.',
    keyPoints: [
      'FCFS: serves in arrival order — fair, poor seek time.',
      'SSTF (Shortest Seek Time First): picks closest track — fast, can starve distant tracks.',
      'SCAN (Elevator): arm sweeps to one end serving requests, then reverses direction.',
      'C-SCAN (Circular SCAN): sweeps in one direction only, jumps back to start — more uniform wait times.',
      'LOOK / C-LOOK: like SCAN/C-SCAN, but reverses at the last actual request rather than the disk boundary.',
    ],
    interviewQA: [
      {
        q: 'Why is SCAN called the Elevator Algorithm?',
        a: 'Like an elevator, the disk arm moves continuously in one direction servicing stops along the way before reversing.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'mphasis', 'hexaware'],
  },
  {
    id: 'os-ipc',
    subject: 'os',
    title: 'Inter-Process Communication (IPC)',
    summary: 'Because processes have isolated address spaces, they rely on OS-provided IPC mechanisms to exchange data safely.',
    keyPoints: [
      'Pipes (Anonymous / Named FIFO): simple unidirectional byte stream, common between parent-child or shell commands.',
      'Message Queues: structured discrete messages stored in a kernel queue.',
      'Shared Memory: fastest IPC — maps the same physical memory region into multiple processes (requires mutex/semaphore).',
      'Sockets: works both locally (Unix sockets) and across networked machines (TCP/UDP).',
    ],
    interviewQA: [
      {
        q: 'Which IPC mechanism is the fastest and why?',
        a: 'Shared Memory — once mapped, processes read/write directly in RAM without copying data through the kernel.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'ltimindtree', 'accenture', 'cognizant'],
  },
  {
    id: 'os-booting-process',
    subject: 'os',
    title: 'Booting Process (BIOS / UEFI → OS)',
    summary: 'Booting is the step-by-step wake-up sequence from pressing the power button to seeing your login screen.',
    keyPoints: [
      '1. Power ON → CPU runs BIOS/UEFI firmware from ROM.',
      '2. POST (Power-On Self-Test) checks RAM, keyboard, and storage.',
      '3. Bootloader (like GRUB or Windows Boot Manager) loads from disk.',
      '4. Kernel loads into RAM, starts drivers, and launches the login screen.',
    ],
    interviewQA: [
      {
        q: 'Cold boot vs Warm boot?',
        a: 'Cold boot starts from a completely powered-off computer; warm boot restarts without cutting power.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'hexaware', 'mphasis'],
  },
  {
    id: 'os-raid-levels',
    subject: 'os',
    title: 'RAID Levels (0, 1, 5, 10)',
    summary: 'RAID combines multiple hard drives/SSDs to boost speed, keep backups if a drive fails, or both.',
    keyPoints: [
      'RAID 0 (Striping): splits data across disks for speed — zero backup if 1 disk dies.',
      'RAID 1 (Mirroring): saves exact duplicate copy on 2 disks — very safe, uses 50% space.',
      'RAID 5 (Striping + Parity): needs 3+ disks, survives 1 dead disk with good storage efficiency.',
      'RAID 10 (1 + 0): fast AND safe — needs at least 4 disks.',
    ],
    interviewQA: [
      {
        q: 'Which RAID level offers the fastest speed with NO fault tolerance?',
        a: 'RAID 0 — losing any single disk loses all data.',
      },
    ],
    companies: ['tcs', 'infosys', 'hcl', 'techm', 'epam', 'deloitte'],
  },
  {
    id: 'os-file-systems',
    subject: 'os',
    title: 'File Systems & Inodes (Simple Guide)',
    summary: 'A file system organizes bytes on disk into named files and folders so the OS can find them quickly.',
    keyPoints: [
      'Common types: NTFS (Windows), ext4 (Linux), APFS (macOS), FAT32 (USB drives).',
      'An inode (Linux) stores file details: size, owner, permissions, and where its blocks sit on disk.',
      'Hard link points directly to the same inode; Soft (Symbolic) link is just a shortcut to the path.',
    ],
    interviewQA: [
      {
        q: 'What happens if you delete the original file behind a hard link vs soft link?',
        a: 'A hard link still works until all links are deleted; a soft link breaks (dangling shortcut).',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'tcs', 'infosys', 'hcl'],
  },
  {
    id: 'os-real-time-os',
    subject: 'os',
    title: 'Types of OS (Batch, Time-Sharing, RTOS)',
    summary: 'Different operating systems prioritize different goals — fairness, battery life, or guaranteed reaction speed.',
    keyPoints: [
      'Batch OS: groups similar jobs and runs them without user input.',
      'Time-Sharing OS: lets many apps/users share the CPU smoothly with fast switching.',
      'Real-Time OS (RTOS): guarantees answers within a strict deadline (airbags, medical gear, robotics).',
      'Distributed OS: makes many networked computers act like one combined system.',
    ],
    interviewQA: [
      {
        q: 'Hard RTOS vs Soft RTOS?',
        a: 'Hard RTOS must NEVER miss a deadline (car brakes); Soft RTOS handles rare small delays (video playback).',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'mphasis'],
  },

  // ================= DBMS (12) =================
  {
    id: 'dbms-acid',
    subject: 'dbms',
    title: 'ACID Properties & Transactions',
    summary: 'A transaction is a single logical unit of work. ACID guarantees keep databases reliable even during crashes or concurrent users.',
    keyPoints: [
      'Atomicity: all-or-nothing execution (either every operation commits or all roll back).',
      'Consistency: every transaction moves the database from one valid state to another (constraints respected).',
      'Isolation: concurrent transactions behave as if executed serially without corrupting intermediate reads.',
      'Durability: once committed, changes survive power loss via write-ahead logs (WAL).',
    ],
    table: {
      title: 'ACID Real-World Example (Bank Transfer)',
      headers: ['Property', 'Bank Transfer Meaning'],
      rows: [
        ['Atomicity', 'Debit A and credit B both succeed, or neither happens'],
        ['Consistency', 'Total money (A + B) remains unchanged'],
        ['Isolation', 'Concurrent balance checks never see half-transferred funds'],
        ['Durability', 'Receipt stays saved even if the server crashes right after'],
      ],
    },
    interviewQA: [
      {
        q: 'Which SQL commands manage transactions?',
        a: 'COMMIT saves changes permanently, ROLLBACK undoes uncommitted changes, and SAVEPOINT creates a partial rollback marker.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'deloitte', 'epam', 'zoho'],
  },
  {
    id: 'dbms-vs-rdbms',
    subject: 'dbms',
    title: 'DBMS vs RDBMS & SQL Sub-languages',
    summary: 'DBMS stores data as files or simple structures; RDBMS stores data in structured tables connected by relations and enforces integrity constraints.',
    keyPoints: [
      'DDL (Data Definition): CREATE, ALTER, DROP, TRUNCATE — defines schema.',
      'DML (Data Manipulation): INSERT, UPDATE, DELETE — works on rows.',
      'DQL (Data Query): SELECT — retrieves rows.',
      'DCL (Data Control): GRANT, REVOKE — controls permissions.',
      'TCL (Transaction Control): COMMIT, ROLLBACK, SAVEPOINT — manages transactions.',
    ],
    table: {
      title: 'DBMS vs RDBMS',
      headers: ['Aspect', 'DBMS', 'RDBMS'],
      rows: [
        ['Storage', 'Files / hierarchical', 'Tables (rows & columns)'],
        ['Relationships', 'No formal relations', 'Primary & Foreign Keys'],
        ['Normalization', 'Usually not applied', 'Supported (1NF–BCNF)'],
        ['Examples', 'XML files, older MS Access', 'MySQL, PostgreSQL, Oracle, SQL Server'],
      ],
    },
    interviewQA: [
      {
        q: 'Is TRUNCATE DDL or DML?',
        a: 'DDL — it deallocates table data pages structurally and resets auto-increment counters without firing row-level DELETE triggers.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'capgemini', 'hcl', 'techm', 'hexaware', 'mphasis'],
  },
  {
    id: 'dbms-keys',
    subject: 'dbms',
    title: 'Database Keys Explained',
    summary: 'Keys uniquely identify rows and connect tables together to enforce referential integrity.',
    keyPoints: [
      'Super Key: any set of columns that uniquely identifies a row (may contain extra columns).',
      'Candidate Key: a minimal Super Key with no redundant columns.',
      'Primary Key: the chosen Candidate Key — must be UNIQUE and NOT NULL.',
      'Alternate Key: candidate keys that were not picked as the Primary Key.',
      'Foreign Key: references a Primary/Unique Key in another table to link rows.',
      'Composite Key: a Primary/Candidate Key formed from two or more columns together.',
    ],
    interviewQA: [
      {
        q: 'Can a Foreign Key contain NULL or duplicate values?',
        a: 'Yes — unless constrained otherwise, a Foreign Key can repeat values and be NULL (e.g., an employee without a department).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'hexaware', 'mphasis'],
  },
  {
    id: 'dbms-normalization',
    subject: 'dbms',
    title: 'Normalization vs Denormalization',
    summary: 'Normalization splits tables to eliminate redundancy and anomalies; denormalization intentionally merges tables to speed up read-heavy analytics.',
    keyPoints: [
      'Anomalies avoided: Insertion, Update, and Deletion anomalies.',
      '1NF: atomic values only. 2NF: remove partial dependencies. 3NF: remove transitive dependencies. BCNF: every determinant is a candidate key.',
      'Denormalization is used in data warehouses / reporting dashboards to avoid expensive multi-table JOINs.',
    ],
    interviewQA: [
      {
        q: 'When would you intentionally denormalize a database?',
        a: 'When read performance is far more critical than write efficiency, such as OLAP analytics or caching computed totals.',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree', 'epam', 'persistent'],
  },
  {
    id: 'dbms-concurrency',
    subject: 'dbms',
    title: 'Concurrency Issues & Isolation Levels',
    summary: 'When multiple users read and write simultaneously, isolation levels balance data accuracy against throughput.',
    keyPoints: [
      'Dirty Read: reading uncommitted data that may later roll back.',
      'Non-Repeatable Read: re-reading the same row returns a different value after another transaction commits.',
      'Phantom Read: re-running a range query reveals newly inserted rows.',
      'Isolation Levels (weakest → strongest): READ UNCOMMITTED → READ COMMITTED → REPEATABLE READ → SERIALIZABLE.',
    ],
    table: {
      title: 'Isolation Levels vs Anomalies',
      headers: ['Level', 'Dirty Read', 'Non-Repeatable', 'Phantom'],
      rows: [
        ['READ UNCOMMITTED', 'Possible', 'Possible', 'Possible'],
        ['READ COMMITTED', 'Prevented', 'Possible', 'Possible'],
        ['REPEATABLE READ', 'Prevented', 'Prevented', 'Possible (InnoDB prevents)'],
        ['SERIALIZABLE', 'Prevented', 'Prevented', 'Prevented'],
      ],
    },
    interviewQA: [
      {
        q: 'What is the default isolation level in PostgreSQL vs MySQL InnoDB?',
        a: 'PostgreSQL defaults to READ COMMITTED; MySQL InnoDB defaults to REPEATABLE READ.',
      },
    ],
    companies: ['infosys', 'accenture', 'cognizant', 'deloitte', 'ltimindtree', 'epam', 'zoho'],
  },
  {
    id: 'dbms-indexing',
    subject: 'dbms',
    title: 'Database Indexing & B+ Trees',
    summary: 'Indexes are sorted lookup structures (typically B+ Trees) that turn O(n) full table scans into O(log n) lookups.',
    keyPoints: [
      'Primary keys automatically create a unique index.',
      'B+ Trees store actual row pointers in linked leaf nodes, making range queries (`BETWEEN`, `>`) super fast.',
      'Hash indexes excel at exact equality (`=`) lookups but cannot speed up range scans or sorting.',
      'Trade-off: faster reads, slightly slower writes and extra disk space.',
    ],
    interviewQA: [
      {
        q: 'Why do databases prefer B+ Trees over Hash tables for indexing?',
        a: 'Because B+ Trees maintain sorted order and support both equality and range queries efficiently.',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'epam', 'zoho'],
  },
  {
    id: 'dbms-architecture',
    subject: 'dbms',
    title: '3-Schema Architecture & Data Independence',
    summary: 'DBMS separates data views into External (user), Conceptual (logical), and Internal (physical) layers so changes at one layer do not break others.',
    keyPoints: [
      'External Level: customized views for specific users/apps (e.g., hiding salary column).',
      'Conceptual (Logical) Level: tables, columns, relationships, and constraints.',
      'Internal (Physical) Level: actual disk storage, files, and indexes.',
      'Physical Data Independence: changing storage/indexes does not break schema. Logical Data Independence: changing schema does not break external views.',
    ],
    interviewQA: [
      {
        q: 'Which is harder to achieve: Physical or Logical Data Independence?',
        a: 'Logical Data Independence, because application queries depend heavily on the logical table structure.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'hexaware', 'mphasis'],
  },
  {
    id: 'dbms-er-cardinality',
    subject: 'dbms',
    title: 'ER Model, Cardinality & Weak Entities',
    summary: 'Entity-Relationship diagrams blueprint tables, attributes, and relationships before writing CREATE TABLE statements.',
    keyPoints: [
      'Strong Entity has its own Primary Key; Weak Entity depends on a Strong Entity and uses a partial key + owner’s PK.',
      '1:1 (One-to-One): e.g., Citizen ↔ Passport.',
      '1:N (One-to-Many): e.g., Department → Employees (FK goes on the "Many" side).',
      'M:N (Many-to-Many): e.g., Students ↔ Courses (resolved via a junction/bridge table).',
    ],
    interviewQA: [
      {
        q: 'How do you represent a Many-to-Many relationship in SQL?',
        a: 'Create a third junction table containing Foreign Keys to both entities (often combined as a composite Primary Key).',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'persistent'],
  },
  {
    id: 'dbms-locking-2pl',
    subject: 'dbms',
    title: 'Locking Protocols & Two-Phase Locking (2PL)',
    summary: 'Databases use locks to coordinate concurrent access and guarantee conflict serializability.',
    keyPoints: [
      'Shared Lock (S-Lock): allows multiple readers simultaneously, blocks writers.',
      'Exclusive Lock (X-Lock): allows only one writer, blocks both readers and other writers.',
      '2PL has two phases: Growing Phase (acquire locks only) and Shrinking Phase (release locks only).',
      'Strict 2PL holds all exclusive locks until COMMIT/ROLLBACK to prevent cascading rollbacks.',
    ],
    interviewQA: [
      {
        q: 'Does 2PL prevent deadlocks?',
        a: 'No! 2PL guarantees serializability, but two transactions holding locks and waiting on each other can still deadlock.',
      },
    ],
    companies: ['epam', 'zoho', 'deloitte', 'ltimindtree', 'persistent'],
  },
  {
    id: 'dbms-query-execution',
    subject: 'dbms',
    title: 'SQL Logical Execution Order & Query Optimization',
    summary: 'SQL is declarative — you say what you want, and the engine executes clauses in a specific logical order, not top-to-bottom.',
    keyPoints: [
      'Order: FROM → JOIN → WHERE → GROUP BY → HAVING → SELECT → DISTINCT → ORDER BY → LIMIT/OFFSET.',
      'This explains why a column alias defined in SELECT cannot be referenced inside WHERE.',
      'Query Optimizer picks the cheapest execution plan (index scan vs sequential scan, hash join vs nested loop).',
      'Use `EXPLAIN` / `EXPLAIN ANALYZE` to inspect slow queries.',
    ],
    interviewQA: [
      {
        q: 'Why can’t you use a SELECT alias in the WHERE clause?',
        a: 'Because WHERE runs BEFORE SELECT is evaluated.',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'deloitte', 'epam', 'ltimindtree'],
  },
  {
    id: 'dbms-oltp-olap',
    subject: 'dbms',
    title: 'OLTP vs OLAP Databases',
    summary: 'OLTP powers real-time day-to-day apps; OLAP powers historical analytics and business intelligence dashboards.',
    keyPoints: [
      'OLTP: short, frequent CRUD transactions, heavily normalized (3NF), low latency.',
      'OLAP: complex read-heavy aggregations over millions of rows, denormalized (Star / Snowflake Schema).',
      'Star Schema: central Fact table surrounded by flat Dimension tables.',
      'Snowflake Schema: normalizes Dimension tables further to save space.',
    ],
    table: {
      title: 'OLTP vs OLAP',
      headers: ['Feature', 'OLTP', 'OLAP'],
      rows: [
        ['Purpose', 'Day-to-day operations', 'Analytics & Reporting'],
        ['Queries', 'Simple INSERT/UPDATE/SELECT', 'Complex JOIN + GROUP BY'],
        ['Schema', 'Normalized (3NF)', 'Denormalized (Star/Snowflake)'],
        ['Examples', 'PostgreSQL, MySQL', 'Snowflake, BigQuery, Redshift'],
      ],
    },
    interviewQA: [
      {
        q: 'Why shouldn’t you run heavy annual sales reports directly on your production OLTP database?',
        a: 'Large table scans contend for CPU, RAM, and locks, slowing down live user transactions.',
      },
    ],
    companies: ['deloitte', 'accenture', 'infosys', 'ltimindtree', 'epam'],
  },
  {
    id: 'dbms-sql-nosql',
    subject: 'dbms',
    title: 'SQL vs NoSQL & CAP Theorem Basics',
    summary: 'SQL databases emphasize rigid schemas and ACID; NoSQL databases emphasize flexible schemas and horizontal scaling.',
    keyPoints: [
      'NoSQL types: Document (MongoDB), Key-Value (Redis), Column-Family (Cassandra), Graph (Neo4j).',
      'CAP Theorem: in a distributed network partition (P), a system must choose between Consistency (C) and Availability (A).',
      'Vertical scaling adds bigger hardware (typical SQL); horizontal scaling adds more servers/shards (typical NoSQL).',
    ],
    table: {
      title: 'SQL vs NoSQL',
      headers: ['Aspect', 'SQL (RDBMS)', 'NoSQL'],
      rows: [
        ['Schema', 'Fixed / predefined', 'Flexible / dynamic'],
        ['Scaling', 'Mainly vertical', 'Mainly horizontal'],
        ['Transactions', 'Strong ACID', 'Often eventual consistency (BASE)'],
        ['Best Fit', 'Banking, ERP, relational data', 'Caches, feeds, logs, catalogs'],
      ],
    },
    interviewQA: [
      {
        q: 'When would you pick MongoDB over PostgreSQL?',
        a: 'When data documents vary widely in shape, nested reads are common, and you need easy horizontal sharding.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'cognizant', 'persistent', 'zoho'],
  },

  // ================= NETWORKS (12) =================
  {
    id: 'net-osi-model',
    subject: 'networks',
    title: 'OSI Model (7 Layers) & TCP/IP Model',
    summary: 'The OSI model breaks network communication into 7 clean abstraction layers, from physical cables up to user applications.',
    keyPoints: [
      'Mnemonic (Top → Bottom): All People Seem To Need Data Processing.',
      'TCP/IP condenses OSI into 4 layers: Application, Transport, Internet, and Network Access.',
      'Each layer adds its own header during sending (encapsulation) and strips it during receiving.',
    ],
    table: {
      title: 'The 7 OSI Layers',
      headers: ['#', 'Layer', 'PDU', 'Key Protocols / Devices'],
      rows: [
        ['7', 'Application', 'Data', 'HTTP, HTTPS, FTP, DNS, SMTP'],
        ['6', 'Presentation', 'Data', 'SSL/TLS, Encryption, JSON, JPEG'],
        ['5', 'Session', 'Data', 'Session management, NetBIOS'],
        ['4', 'Transport', 'Segment / Datagram', 'TCP, UDP, Port numbers'],
        ['3', 'Network', 'Packet', 'IP, ICMP, Router'],
        ['2', 'Data Link', 'Frame', 'Ethernet, MAC address, Switch'],
        ['1', 'Physical', 'Bits', 'Cables, Fiber, Wi-Fi radio, Hub'],
      ],
    },
    interviewQA: [
      {
        q: 'Which layer does a Router operate at vs a Switch?',
        a: 'A Switch operates at Layer 2 (Data Link, using MAC addresses). A Router operates at Layer 3 (Network, using IP addresses).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'hexaware', 'mphasis'],
  },
  {
    id: 'net-tcp-udp',
    subject: 'networks',
    title: 'TCP vs UDP & 3-Way Handshake',
    summary: 'TCP offers reliable, ordered delivery via a connection handshake; UDP trades reliability for minimal latency and speed.',
    keyPoints: [
      'TCP 3-Way Handshake: Client sends SYN → Server replies SYN-ACK → Client replies ACK.',
      'TCP teardown uses a 4-way FIN/ACK exchange.',
      'TCP guarantees delivery using sequence numbers, acknowledgments, and retransmissions.',
      'UDP is connectionless with a tiny 8-byte header — ideal for real-time traffic.',
    ],
    table: {
      title: 'TCP vs UDP',
      headers: ['Feature', 'TCP', 'UDP'],
      rows: [
        ['Connection', 'Connection-oriented', 'Connectionless'],
        ['Reliability', 'Guaranteed & ordered', 'Best-effort, no guarantee'],
        ['Speed', 'Slower (overhead)', 'Faster (lightweight)'],
        ['Use Cases', 'HTTP/S, Email, File Transfer', 'Video calls, Gaming, DNS, Live Streaming'],
      ],
    },
    interviewQA: [
      {
        q: 'Why does DNS usually use UDP instead of TCP?',
        a: 'DNS queries are tiny single request-response packets; skipping the TCP handshake makes lookups much faster.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'deloitte'],
  },
  {
    id: 'net-http-https',
    subject: 'networks',
    title: 'HTTP vs HTTPS & Common Status Codes',
    summary: 'HTTP is the stateless web protocol; HTTPS wraps HTTP inside TLS/SSL encryption to protect data privacy and integrity.',
    keyPoints: [
      'HTTP runs on port 80; HTTPS runs on port 443.',
      'Methods: GET (read), POST (create), PUT (replace), PATCH (partial update), DELETE (remove).',
      'GET, PUT, and DELETE are idempotent; POST is NOT idempotent.',
      'Status classes: 2xx Success, 3xx Redirect, 4xx Client Error, 5xx Server Error.',
    ],
    table: {
      title: 'Must-Know HTTP Status Codes',
      headers: ['Code', 'Meaning', 'When It Happens'],
      rows: [
        ['200', 'OK', 'Successful request'],
        ['201', 'Created', 'Resource created via POST'],
        ['301', 'Moved Permanently', 'Permanent URL redirect'],
        ['400', 'Bad Request', 'Malformed input / validation failure'],
        ['401', 'Unauthorized', 'Missing or invalid authentication'],
        ['403', 'Forbidden', 'Authenticated, but no permission'],
        ['404', 'Not Found', 'Endpoint or resource does not exist'],
        ['500', 'Internal Server Error', 'Unhandled server-side error'],
      ],
    },
    interviewQA: [
      {
        q: '401 Unauthorized vs 403 Forbidden?',
        a: '401 means "who are you?" (unauthenticated). 403 means "I know who you are, but you are not allowed" (unauthorized role).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'ltimindtree', 'deloitte', 'epam', 'zoho'],
  },
  {
    id: 'net-dns-ip-mac',
    subject: 'networks',
    title: 'DNS, DHCP, IP Address & MAC Address',
    summary: 'DNS translates domain names to IP addresses, DHCP assigns dynamic IPs, and MAC addresses uniquely identify network hardware.',
    keyPoints: [
      'IPv4 is 32-bit (e.g., 192.168.1.1, ~4.3 billion addresses); IPv6 is 128-bit.',
      'IP Address is logical and changes per network; MAC Address is a 48-bit physical hardware ID burned into the NIC.',
      'DNS hierarchy: Browser Cache → OS Cache → Resolver → Root → TLD (.com) → Authoritative server.',
      'DHCP uses DORA (Discover, Offer, Request, Acknowledge) to lease IP settings automatically.',
    ],
    interviewQA: [
      {
        q: 'What happens step-by-step when you type google.com in a browser?',
        a: 'DNS resolves IP → TCP 3-way handshake → TLS handshake (HTTPS) → Browser sends HTTP GET → Server responds with HTML → Browser parses and renders.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam'],
  },
  {
    id: 'net-subnetting-cidr',
    subject: 'networks',
    title: 'IP Classes, Private IPs & Subnetting (CIDR)',
    summary: 'Subnetting splits a large IP network into smaller logical sub-networks for security and efficient IP usage.',
    keyPoints: [
      'Private IP ranges (non-routable on public internet): `10.0.0.0/8`, `172.16.0.0/12`, `192.168.0.0/16`.',
      'Loopback address: `127.0.0.1` (`localhost`) tests the local network stack without leaving the device.',
      'CIDR `/24` means 24 network bits and 8 host bits → 2⁸ − 2 = 254 usable host IPs.',
      'Subtract 2 hosts for Network Address (all 0s) and Broadcast Address (all 1s).',
    ],
    interviewQA: [
      {
        q: 'How many usable IP addresses are in a /26 subnet?',
        a: '32 − 26 = 6 host bits → 2⁶ − 2 = 62 usable hosts.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'accenture', 'capgemini', 'mphasis'],
  },
  {
    id: 'net-devices',
    subject: 'networks',
    title: 'Hub vs Switch vs Router vs Gateway',
    summary: 'Network hardware operates at different OSI layers to forward traffic smarter and reduce collisions.',
    keyPoints: [
      'Hub (Layer 1): dumb repeater — broadcasts every bit to all ports (single collision domain).',
      'Switch (Layer 2): forwards frames ONLY to the target port using a MAC address table.',
      'Router (Layer 3): connects different networks and picks best paths using IP routing tables.',
      'Gateway: translates between completely different protocols/architectures; Modem modulates analog ↔ digital.',
    ],
    table: {
      title: 'Networking Devices',
      headers: ['Device', 'OSI Layer', 'Address Used', 'Broadcasts?'],
      rows: [
        ['Hub', 'Layer 1 (Physical)', 'None', 'Always (all ports)'],
        ['Switch', 'Layer 2 (Data Link)', 'MAC Address', 'Only if unknown'],
        ['Router', 'Layer 3 (Network)', 'IP Address', 'Blocks broadcasts'],
      ],
    },
    interviewQA: [
      {
        q: 'Why did switches replace hubs in modern LANs?',
        a: 'Switches give each port its own collision domain and send frames only to the intended MAC address, cutting wasted traffic.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'hexaware'],
  },
  {
    id: 'net-topologies',
    subject: 'networks',
    title: 'Network Topologies',
    summary: 'Topology describes the physical or logical layout of nodes and links in a network.',
    keyPoints: [
      'Star: all devices connect to a central switch — easy to manage, single point of failure at center.',
      'Mesh: every node connects to multiple/all others — highest redundancy; full mesh needs n(n−1)/2 cables.',
      'Bus: single shared backbone cable — cheap, prone to collisions and backbone failure.',
      'Ring: nodes form a closed loop passing tokens/frames in sequence.',
      'Hybrid: combines two or more topologies (most enterprise networks).',
    ],
    interviewQA: [
      {
        q: 'How many cables are required for a full mesh of 6 computers?',
        a: 'n(n−1)/2 = 6×5/2 = 15 cables.',
      },
    ],
    companies: ['tcs', 'wipro', 'techm', 'hcl', 'mphasis'],
  },
  {
    id: 'net-arp-icmp-nat',
    subject: 'networks',
    title: 'ARP, ICMP (Ping) & NAT',
    summary: 'Supporting protocols glue IP routing, local Ethernet framing, diagnostics, and IPv4 conservation together.',
    keyPoints: [
      'ARP (Address Resolution Protocol): finds the MAC address corresponding to a known IP on the local LAN.',
      'ICMP: sends error & diagnostic messages — powers `ping` (Echo Request/Reply) and `traceroute`.',
      'NAT (Network Address Translation): lets dozens of home/office private IPs share ONE public IPv4 address.',
    ],
    interviewQA: [
      {
        q: 'Why do home routers still work on IPv4 despite IPv4 address exhaustion?',
        a: 'Because of NAT — all local devices share the router’s single public IP using unique port mappings.',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'cognizant', 'hcl', 'persistent'],
  },
  {
    id: 'net-tls-security',
    subject: 'networks',
    title: 'SSL/TLS Handshake, Encryption & Firewalls',
    summary: 'Modern web security combines asymmetric key exchange with fast symmetric encryption to protect traffic end-to-end.',
    keyPoints: [
      'Symmetric Encryption (AES): same key encrypts & decrypts — super fast for bulk data.',
      'Asymmetric Encryption (RSA / ECC): public key encrypts, private key decrypts — solves secure key exchange.',
      'TLS uses asymmetric encryption during handshake to verify the certificate and agree on a fast symmetric session key.',
      'Firewall: filters incoming/outgoing traffic by IP, port, protocol, or application rules.',
    ],
    interviewQA: [
      {
        q: 'Why doesn’t HTTPS use RSA for the entire web page transfer?',
        a: 'Asymmetric cryptography is much slower than symmetric AES, so TLS only uses it to exchange the session key.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'cognizant', 'infosys', 'zoho'],
  },
  {
    id: 'net-email-file-protocols',
    subject: 'networks',
    title: 'Common Protocols & Standard Ports',
    summary: 'Knowing standard ports and email/file protocols is a frequent MCQ and rapid-fire interview staple.',
    keyPoints: [
      'Remote Login: SSH (22, encrypted) vs Telnet (23, plaintext — avoid!).',
      'File Transfer: FTP (20/21, plaintext) vs SFTP (22, over SSH).',
      'Email Sending: SMTP (25/587). Email Receiving: POP3 (110, downloads & deletes) vs IMAP (143/993, syncs across devices).',
      'Web & DNS: HTTP (80), HTTPS (443), DNS (53), DHCP (67/68).',
    ],
    table: {
      title: 'Quick Port Cheat Sheet',
      headers: ['Protocol', 'Port', 'Transport', 'Purpose'],
      rows: [
        ['SSH / SFTP', '22', 'TCP', 'Secure remote shell & file transfer'],
        ['SMTP', '25 / 587', 'TCP', 'Sending emails'],
        ['DNS', '53', 'UDP/TCP', 'Domain → IP lookup'],
        ['HTTP / HTTPS', '80 / 443', 'TCP', 'Web traffic'],
        ['POP3 / IMAP', '110 / 143', 'TCP', 'Receiving emails'],
      ],
    },
    interviewQA: [
      {
        q: 'POP3 vs IMAP?',
        a: 'POP3 typically downloads mail to one device and removes it from the server; IMAP keeps mail synced on the server across phone and laptop.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'hexaware', 'mphasis'],
  },
  {
    id: 'net-flow-congestion',
    subject: 'networks',
    title: 'Flow Control vs Congestion Control',
    summary: 'Flow control protects a slow receiver from being overwhelmed; congestion control protects the intermediate network from collapsing.',
    keyPoints: [
      'Flow Control (End-to-End): Sliding Window advertises receiver buffer size (`rwnd`).',
      'Congestion Control (Network-Wide): TCP Slow Start, Congestion Avoidance, Fast Retransmit, and Fast Recovery (`cwnd`).',
      'Stop-and-Wait sends 1 frame and waits for ACK; Go-Back-N and Selective Repeat pipeline multiple frames.',
    ],
    interviewQA: [
      {
        q: 'Go-Back-N vs Selective Repeat?',
        a: 'Go-Back-N resends the lost frame and ALL subsequent frames; Selective Repeat resends ONLY the specific corrupted/lost frame.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'infosys', 'cognizant'],
  },
  {
    id: 'net-rest-cookies-cors',
    subject: 'networks',
    title: 'REST APIs, Cookies vs Sessions vs JWT & CORS',
    summary: 'Almost every modern web project interview asks how browsers authenticate and call backend APIs safely.',
    keyPoints: [
      'REST APIs are stateless, resource-based (`/users/42`), and use standard HTTP verbs & JSON.',
      'Cookie: tiny key-value stored by browser and sent automatically with matching requests.',
      'Session: state stored on the server; browser holds only a random `sessionId` cookie.',
      'JWT (JSON Web Token): signed stateless token (Header.Payload.Signature) verified without hitting session storage.',
      'CORS: browser security rule blocking cross-origin JS calls unless the server sends `Access-Control-Allow-Origin`.',
    ],
    interviewQA: [
      {
        q: 'Session vs JWT in one line?',
        a: 'Sessions store user state on the server (easy instant revoke); JWTs carry signed state on the client (easy horizontal scaling).',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'cognizant', 'ltimindtree', 'zoho', 'persistent'],
  },
  {
    id: 'net-proxy-load-balancer',
    subject: 'networks',
    title: 'Proxy, Reverse Proxy & Load Balancer',
    summary: 'These middlemen sit between users and servers to hide identities, cache content, and split heavy traffic.',
    keyPoints: [
      'Forward Proxy: stands in front of the USER (e.g., office firewall hiding client IPs).',
      'Reverse Proxy: stands in front of SERVERS (handles SSL, caching, hides real backend IP — e.g., Nginx).',
      'Load Balancer: spreads incoming users evenly across multiple servers so one server does not crash.',
    ],
    interviewQA: [
      {
        q: 'Forward proxy vs Reverse proxy in one line?',
        a: 'Forward proxy protects/represents the client; reverse proxy protects/manages the servers.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'infosys', 'cognizant', 'ltimindtree', 'zoho'],
  },
  {
    id: 'net-vpn-tunneling',
    subject: 'networks',
    title: 'VPN & Encrypted Tunneling',
    summary: 'A VPN creates a locked private tunnel over the public internet so your data cannot be read on open Wi-Fi.',
    keyPoints: [
      'Encrypts traffic between your laptop and the VPN server.',
      'Hides your real IP address and makes it look like you are on the VPN’s network.',
      'Companies use VPNs so remote staff can safely reach internal tools.',
    ],
    interviewQA: [
      {
        q: 'Does a VPN replace HTTPS?',
        a: 'No — VPN protects traffic up to the VPN server, while HTTPS protects data all the way to the website server.',
      },
    ],
    companies: ['tcs', 'infosys', 'accenture', 'deloitte', 'epam', 'hcl', 'wipro'],
  },
  {
    id: 'net-lan-man-wan',
    subject: 'networks',
    title: 'LAN, MAN, WAN & PAN Basics',
    summary: 'Networks are grouped by how much physical area they cover — from a single desk to the whole planet.',
    keyPoints: [
      'PAN (Personal): a few meters (Bluetooth headphones, smartwatch).',
      'LAN (Local): one home, office, or lab (very fast Ethernet / Wi-Fi).',
      'MAN (Metropolitan): covers a whole city or large university campus.',
      'WAN (Wide): spans countries and continents — the Internet is the biggest WAN.',
    ],
    interviewQA: [
      {
        q: 'Which network type is fastest and cheapest to manage?',
        a: 'LAN — short cables, high speed, and owned by one home or company.',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'capgemini', 'hexaware', 'mphasis'],
  },
  {
    id: 'net-packet-headers-mtu',
    subject: 'networks',
    title: 'TCP vs UDP Headers & MTU Basics',
    summary: 'Every network packet carries a small label (header). Smaller labels mean less overhead and faster sending.',
    keyPoints: [
      'TCP header is at least 20 bytes (needs sequence numbers, ACK, flags, window size).',
      'UDP header is only 8 bytes (source port, dest port, length, checksum).',
      'MTU (Maximum Transmission Unit): biggest packet a link allows (standard Ethernet = 1500 bytes).',
    ],
    interviewQA: [
      {
        q: 'Why is UDP’s header so much smaller than TCP’s?',
        a: 'UDP skips ordering, retries, and flow-control bookkeeping, keeping only the basics.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'infosys', 'cognizant'],
  },

  // ================= OOP (4) =================
  {
    id: 'oop-four-pillars',
    subject: 'oop',
    title: 'The 4 Pillars of OOP',
    summary: 'Object-Oriented Programming structures software around objects that bundle data and behavior using Encapsulation, Abstraction, Inheritance, and Polymorphism.',
    keyPoints: [
      'Encapsulation: bundle fields & methods inside a class and protect internal state with private/protected access.',
      'Abstraction: expose only essential behavior while hiding complex implementation details.',
      'Inheritance: a child class reuses and extends fields/methods from a parent class (IS-A relationship).',
      'Polymorphism: one interface, many forms — same method call behaves differently depending on arguments or object type.',
    ],
    codeSnippet: {
      label: 'Java OOP Pillars Example',
      code: `abstract class Shape {                    // Abstraction
    private String name;                  // Encapsulation (private state)
    public Shape(String name) { this.name = name; }
    public String getName() { return name; }
    public abstract double area();
}

class Circle extends Shape {              // Inheritance
    private double r;
    public Circle(double r) { super("Circle"); this.r = r; }

    @Override
    public double area() { return Math.PI * r * r; }  // Polymorphism
}`,
    },
    interviewQA: [
      {
        q: 'Encapsulation vs Abstraction in one sentence?',
        a: 'Encapsulation hides data behind access modifiers (data safety); abstraction hides complexity behind clean interfaces (design simplicity).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'deloitte', 'epam', 'zoho', 'persistent', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-overloading-overriding',
    subject: 'oop',
    title: 'Method Overloading vs Method Overriding',
    summary: 'Overloading achieves compile-time polymorphism within one class; overriding achieves runtime polymorphism across a parent-child hierarchy.',
    keyPoints: [
      'Overloading: same method name, different parameter count/type/order — resolved at compile time.',
      'Overriding: child class redefines a parent method with the exact same signature — resolved at runtime (dynamic dispatch).',
      'Cannot overload purely by changing return type.',
      'Private, static, and final methods cannot be overridden in Java.',
    ],
    table: {
      title: 'Overloading vs Overriding',
      headers: ['Aspect', 'Method Overloading', 'Method Overriding'],
      rows: [
        ['Polymorphism Type', 'Compile-time (static)', 'Runtime (dynamic)'],
        ['Parameters', 'Must be different', 'Must be identical'],
        ['Inheritance Needed?', 'No (same class)', 'Yes (parent & child)'],
        ['Return Type', 'Can differ (with diff params)', 'Same or covariant'],
      ],
    },
    interviewQA: [
      {
        q: 'What is a virtual function in C++?',
        a: 'A member function declared with `virtual` so calls through a base pointer dispatch to the derived override at runtime.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-abstract-vs-interface',
    subject: 'oop',
    title: 'Abstract Class vs Interface',
    summary: 'Both achieve abstraction, but an abstract class shares common state/implementation while an interface defines a capability contract.',
    keyPoints: [
      'A class can extend only one abstract class, but implement multiple interfaces.',
      'Abstract classes can have constructors and instance fields; interfaces focus on method contracts.',
      'In Java 8+, interfaces can also include `default` and `static` helper methods.',
      'Use abstract class for "IS-A" shared base logic; use interface for "CAN-DO" abilities (Comparable, Serializable).',
    ],
    table: {
      title: 'Abstract Class vs Interface',
      headers: ['Feature', 'Abstract Class', 'Interface'],
      rows: [
        ['Multiple Inheritance', 'No (single extend)', 'Yes (multiple implement)'],
        ['Constructors', 'Yes', 'No'],
        ['Fields', 'Any (private, static, mutable)', 'Public static final constants'],
        ['Best Fit', 'Closely related classes', 'Unrelated classes sharing behavior'],
      ],
    },
    interviewQA: [
      {
        q: 'Why does Java disallow multiple class inheritance?',
        a: 'To avoid the Diamond Problem — ambiguity over which parent’s method or state a subclass should inherit.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-constructors-keywords',
    subject: 'oop',
    title: 'Constructors, Static/Final & Access Modifiers',
    summary: 'Constructors initialize newly created objects, access modifiers enforce visibility boundaries, and static/final control memory and mutability.',
    keyPoints: [
      'Constructor types: Default, Parameterized, and Copy Constructor (explicit in C++).',
      'Access modifiers: private (class only), default/package, protected (subclass + package), public (everywhere).',
      '`static`: belongs to the class itself rather than individual objects — shared across all instances.',
      '`final` (Java) / `const` (C++): prevents reassignment of variables, overriding of methods, or inheritance of final classes.',
    ],
    interviewQA: [
      {
        q: 'Can a constructor be private?',
        a: 'Yes! Private constructors are used in the Singleton design pattern and utility classes so callers cannot instantiate them directly.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-class-object',
    subject: 'oop',
    title: 'Class vs Object & Memory Allocation',
    summary: 'A class is a blueprint/template; an object is a real instance created from that blueprint in memory.',
    keyPoints: [
      'Defining a class takes NO object memory — memory is allocated only when you create an object (`new`).',
      'Objects live on the Heap; reference variables pointing to them live on the Stack.',
      'You can create hundreds of independent objects from one single class.',
    ],
    table: {
      title: 'Class vs Object',
      headers: ['Feature', 'Class', 'Object'],
      rows: [
        ['What is it?', 'Blueprint / plan', 'Real working instance'],
        ['Memory used?', 'No (only metadata)', 'Yes (allocated on Heap)'],
        ['Example', 'Car (design)', 'My red Honda City'],
      ],
    },
    interviewQA: [
      {
        q: 'Can you have a class without objects?',
        a: 'Yes! Utility classes (like Java’s Math class) hold only static methods and never need an object.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-inheritance-types',
    subject: 'oop',
    title: 'Types of Inheritance & Diamond Problem',
    summary: 'Inheritance lets a child class reuse code from a parent class. Knowing all 5 types prevents classic OOP interview traps.',
    keyPoints: [
      'Single: A → B | Multilevel: A → B → C | Hierarchical: A → B and A → C.',
      'Multiple: A & B → C (supported in C++/Python, disallowed for classes in Java).',
      'Hybrid: mix of two or more types.',
      'Diamond Problem: if B and C both inherit A, and D inherits B and C, which copy of A does D get?',
    ],
    interviewQA: [
      {
        q: 'How does C++ solve the Diamond Problem?',
        a: 'Using `virtual` inheritance (`class B : virtual public A`) so D receives only one shared copy of A.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-composition-aggregation',
    subject: 'oop',
    title: 'IS-A vs HAS-A (Association, Aggregation, Composition)',
    summary: 'Not every relationship should use inheritance! Often holding another object (HAS-A) is cleaner and safer.',
    keyPoints: [
      'Inheritance (IS-A): Dog IS-A Animal.',
      'Association: loose connection (Teacher ↔ Student — both live independently).',
      'Aggregation (weak HAS-A): Department HAS Teachers (if dept closes, teachers still exist).',
      'Composition (strong HAS-A): House HAS Rooms (if house is destroyed, rooms disappear too).',
    ],
    interviewQA: [
      {
        q: 'Why do developers say "favor composition over inheritance"?',
        a: 'Composition keeps classes loosely coupled and easy to swap without breaking deep parent-child chains.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys', 'accenture', 'cognizant'],
  },
  {
    id: 'oop-solid',
    subject: 'oop',
    title: 'SOLID Principles (Simple Real-World Guide)',
    summary: '5 easy design rules that keep OOP code clean, readable, and safe to change as projects grow.',
    keyPoints: [
      'S — Single Responsibility: one class should do one main job.',
      'O — Open/Closed: open for adding new features, closed for editing working code.',
      'L — Liskov Substitution: a child class should work anywhere its parent class is expected.',
      'I — Interface Segregation: split big fat interfaces into small focused ones.',
      'D — Dependency Inversion: depend on interfaces/abstractions, not hardcoded concrete classes.',
    ],
    interviewQA: [
      {
        q: 'Give one easy example of Single Responsibility Principle.',
        a: 'Keep User data, Email sending, and PDF invoice generation in 3 separate classes instead of one giant User class.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'ltimindtree', 'zoho', 'persistent', 'infosys', 'cognizant'],
  },
  {
    id: 'oop-exception-handling',
    subject: 'oop',
    title: 'Exception Handling (try, catch, finally, throw)',
    summary: 'Exceptions catch runtime mistakes (like dividing by zero or missing files) cleanly instead of crashing the whole app.',
    keyPoints: [
      '`try`: wrap risky code | `catch`: handle the error | `finally`: always runs (cleanup like closing files).',
      '`throw`: raise an exception right now inside code. `throws`: declare that a method might pass an exception up.',
      'Checked exceptions (IOException) must be handled at compile time; Unchecked (NullPointerException) happen at runtime.',
    ],
    interviewQA: [
      {
        q: 'Does the `finally` block run even if there is a `return` inside `try`?',
        a: 'Yes! `finally` still runs right before returning (except if the JVM exits forcibly via System.exit).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'epam', 'zoho', 'persistent', 'hcl'],
  },
  {
    id: 'oop-shallow-deep-copy',
    subject: 'oop',
    title: 'Shallow Copy vs Deep Copy',
    summary: 'Copying an object can either share inner memory references (shallow) or clone everything freshly (deep).',
    keyPoints: [
      'Shallow Copy: copies top-level fields, but nested objects/arrays still point to the SAME memory.',
      'Changing a nested list in a shallow copy accidentally changes the original too!',
      'Deep Copy: recursively clones nested objects so both copies are 100% independent.',
    ],
    interviewQA: [
      {
        q: 'When is a shallow copy risky?',
        a: 'Whenever your object holds mutable fields like arrays, lists, maps, or pointers.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'infosys', 'accenture', 'cognizant', 'ltimindtree'],
  },
  {
    id: 'oop-garbage-collection',
    subject: 'oop',
    title: 'Garbage Collection & Memory Leaks',
    summary: 'Garbage Collection automatically frees Heap objects that no variable references anymore.',
    keyPoints: [
      'Java & Python have automatic Garbage Collection (GC); C++ requires manual `delete` or smart pointers (`unique_ptr`).',
      'Memory Leak: unused objects stay referenced forever (e.g., global cache that never clears) so GC cannot free them.',
      'Dangling Pointer (C++): pointer still holding an address after its memory was freed.',
    ],
    interviewQA: [
      {
        q: 'Can memory leaks still happen in Java or Python?',
        a: 'Yes! If you keep adding unused objects to a static list/map, the GC treats them as still in use.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys', 'cognizant'],
  },
  {
    id: 'oop-this-super-keywords',
    subject: 'oop',
    title: 'this vs super Keywords',
    summary: '`this` refers to the current object; `super` refers to the immediate parent class.',
    keyPoints: [
      '`this.name = name;` separates object field from method parameter of the same name.',
      '`super()` calls the parent class constructor (must be the first line in a child constructor in Java).',
      '`super.method()` lets an overridden child method still call the parent version.',
    ],
    interviewQA: [
      {
        q: 'Can you use `this` or `super` inside a `static` method?',
        a: 'No! Static methods belong to the class itself, so there is no object instance for `this` or `super`.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  // SQL (6)
  {
    id: 'q-sql-1',
    subject: 'sql',
    question: 'Which window function finds the 2nd highest DISTINCT salary reliably even when two employees tie for 1st?',
    options: ['ROW_NUMBER()', 'DENSE_RANK()', 'RANK()', 'NTILE(2)'],
    answerIndex: 1,
    explanation: 'DENSE_RANK() assigns rank 1 to tied top salaries and rank 2 to the very next distinct salary without skipping numbers.',
  },
  {
    id: 'q-sql-2',
    subject: 'sql',
    question: 'Which SQL clause filters groups AFTER a GROUP BY aggregation?',
    options: ['WHERE', 'ORDER BY', 'HAVING', 'DISTINCT'],
    answerIndex: 2,
    explanation: 'WHERE filters individual rows before grouping, whereas HAVING filters aggregated groups.',
  },
  {
    id: 'q-sql-3',
    subject: 'sql',
    question: 'What does SELECT COUNT(bonus) return if a table has 5 rows and 2 rows have bonus = NULL?',
    options: ['5', '3', '2', 'NULL'],
    answerIndex: 1,
    explanation: 'COUNT(column) ignores NULL values, whereas COUNT(*) counts all 5 rows.',
  },
  {
    id: 'q-sql-4',
    subject: 'sql',
    question: 'Which command removes all rows from a table WITHOUT firing DELETE triggers and keeps the table structure?',
    options: ['DROP', 'DELETE', 'TRUNCATE', 'ALTER'],
    answerIndex: 2,
    explanation: 'TRUNCATE is a fast DDL command that clears all rows while preserving the table schema.',
  },
  {
    id: 'q-sql-5',
    subject: 'sql',
    question: 'Which function returns the first non-NULL value in a list of expressions across standard SQL databases?',
    options: ['NULLIF()', 'COALESCE()', 'NVL()', 'CONCAT()'],
    answerIndex: 1,
    explanation: 'COALESCE(a, b, c) is ANSI-standard SQL and returns the first non-NULL argument.',
  },
  {
    id: 'q-sql-6',
    subject: 'sql',
    question: 'Inside an INSERT trigger, which pseudo-row holds the values being inserted?',
    options: ['OLD', 'NEW', 'PREV', 'CURRENT'],
    answerIndex: 1,
    explanation: 'INSERT triggers only have NEW; DELETE triggers only have OLD; UPDATE triggers have both OLD and NEW.',
  },

  // OS (10)
  {
    id: 'q-os-1',
    subject: 'os',
    question: 'Which of the following is NOT one of the 4 Coffman conditions for deadlock?',
    options: ['Mutual Exclusion', 'Hold and Wait', 'Preemption', 'Circular Wait'],
    answerIndex: 2,
    explanation: 'Deadlock requires NO Preemption. Allowing preemption actually prevents deadlock.',
  },
  {
    id: 'q-os-2',
    subject: 'os',
    question: 'What do threads inside the same process share?',
    options: ['Stack & Registers', 'Heap & Code segment', 'Program Counter', 'Thread ID'],
    answerIndex: 1,
    explanation: 'Threads share code, data, and heap memory, while each keeps its own stack, registers, and program counter.',
  },
  {
    id: 'q-os-3',
    subject: 'os',
    question: 'Which CPU scheduling algorithm uses a fixed time quantum and is best for time-sharing systems?',
    options: ['FCFS', 'SJF', 'Round Robin', 'LIFO'],
    answerIndex: 2,
    explanation: 'Round Robin preempts each process after a fixed time quantum so every task stays responsive.',
  },
  {
    id: 'q-os-4',
    subject: 'os',
    question: 'What is "thrashing" in operating systems?',
    options: [
      'CPU overheating under heavy load',
      'Spending more time swapping pages than executing processes',
      'Deleting corrupt files from disk',
      'Running two threads at the same priority',
    ],
    answerIndex: 1,
    explanation: 'Thrashing happens when excessive page faults keep the OS busy swapping pages between RAM and disk.',
  },
  {
    id: 'q-os-5',
    subject: 'os',
    question: 'Which page replacement algorithm suffers from Belady’s Anomaly?',
    options: ['LRU', 'Optimal', 'FIFO', 'Second-Chance'],
    answerIndex: 2,
    explanation: 'Under FIFO, giving a process MORE physical frames can paradoxically cause MORE page faults.',
  },
  {
    id: 'q-os-6',
    subject: 'os',
    question: 'Which IPC mechanism is generally the FASTEST for sharing large data between local processes?',
    options: ['Pipes', 'Message Queues', 'Shared Memory', 'Sockets'],
    answerIndex: 2,
    explanation: 'Shared Memory avoids copying data through the kernel after the shared region is mapped.',
  },
  {
    id: 'q-os-7',
    subject: 'os',
    question: 'A child process that finished running but still has an entry in the process table waiting for its parent’s wait() is called a:',
    options: ['Orphan process', 'Zombie process', 'Daemon process', 'Thread'],
    answerIndex: 1,
    explanation: 'A Zombie stays in the table until the parent reads its exit status via wait().',
  },
  {
    id: 'q-os-8',
    subject: 'os',
    question: 'Which disk scheduling algorithm is also known as the Elevator Algorithm?',
    options: ['FCFS', 'SSTF', 'SCAN', 'FIFO'],
    answerIndex: 2,
    explanation: 'SCAN sweeps the disk head in one direction servicing requests like an elevator, then reverses.',
  },
  {
    id: 'q-os-9',
    subject: 'os',
    question: 'Which memory segment stores local variables and function call return addresses?',
    options: ['Heap', 'BSS', 'Text', 'Stack'],
    answerIndex: 3,
    explanation: 'The Stack allocates LIFO frames for every active function call.',
  },
  {
    id: 'q-os-10',
    subject: 'os',
    question: 'What hardware cache speeds up virtual-to-physical page number translations?',
    options: ['L1 Data Cache', 'TLB', 'ALU', 'DMA'],
    answerIndex: 1,
    explanation: 'The Translation Lookaside Buffer (TLB) caches recent Page Table mappings.',
  },

  // DBMS (10)
  {
    id: 'q-dbms-1',
    subject: 'dbms',
    question: 'In ACID, which property guarantees "all-or-nothing" execution of a transaction?',
    options: ['Atomicity', 'Consistency', 'Isolation', 'Durability'],
    answerIndex: 0,
    explanation: 'Atomicity ensures either every statement in a transaction succeeds together or none take effect.',
  },
  {
    id: 'q-dbms-2',
    subject: 'dbms',
    question: 'Which normal form eliminates transitive dependency (non-key attribute depending on another non-key attribute)?',
    options: ['1NF', '2NF', '3NF', '0NF'],
    answerIndex: 2,
    explanation: '3NF requires 2NF plus no transitive dependencies between non-prime attributes.',
  },
  {
    id: 'q-dbms-3',
    subject: 'dbms',
    question: 'How many clustered indexes can a single table typically have?',
    options: ['Unlimited', 'Two', 'At most one', 'Zero'],
    answerIndex: 2,
    explanation: 'A clustered index defines the physical row order on disk, so a table can only have one.',
  },
  {
    id: 'q-dbms-4',
    subject: 'dbms',
    question: 'Which SQL command type do GRANT and REVOKE belong to?',
    options: ['DDL', 'DML', 'DCL', 'TCL'],
    answerIndex: 2,
    explanation: 'GRANT and REVOKE manage access permissions and belong to Data Control Language (DCL).',
  },
  {
    id: 'q-dbms-5',
    subject: 'dbms',
    question: 'Which anomaly occurs when a transaction reads uncommitted data written by another transaction that later rolls back?',
    options: ['Phantom Read', 'Dirty Read', 'Lost Update', 'Deadlock'],
    answerIndex: 1,
    explanation: 'A Dirty Read sees uncommitted changes that may never become permanent.',
  },
  {
    id: 'q-dbms-6',
    subject: 'dbms',
    question: 'Which data structure do most relational databases use for standard B-Tree indexes supporting range queries?',
    options: ['Hash Table', 'B+ Tree', 'Circular Queue', 'Max Heap'],
    answerIndex: 1,
    explanation: 'B+ Trees link all leaf nodes in sorted order, making BETWEEN and > scans very efficient.',
  },
  {
    id: 'q-dbms-7',
    subject: 'dbms',
    question: 'How is a Many-to-Many (M:N) relationship implemented in a relational database?',
    options: [
      'Two Primary Keys in one table',
      'A third junction/bridge table with Foreign Keys to both tables',
      'Storing comma-separated IDs',
      'Using a trigger only',
    ],
    answerIndex: 1,
    explanation: 'A junction table cleanly decomposes M:N into two 1:N relationships without violating 1NF.',
  },
  {
    id: 'q-dbms-8',
    subject: 'dbms',
    question: 'Which clause executes FIRST in SQL’s logical query processing order?',
    options: ['SELECT', 'WHERE', 'FROM', 'ORDER BY'],
    answerIndex: 2,
    explanation: 'SQL evaluates FROM/JOIN first, then WHERE, GROUP BY, HAVING, SELECT, and finally ORDER BY/LIMIT.',
  },
  {
    id: 'q-dbms-9',
    subject: 'dbms',
    question: 'Which schema is typically used in OLAP data warehouses with a central Fact table surrounded by flat Dimension tables?',
    options: ['Star Schema', 'B-Tree Schema', 'Circular Schema', '3NF OLTP Schema'],
    answerIndex: 0,
    explanation: 'Star Schema minimizes JOIN depth for fast analytical reporting queries.',
  },
  {
    id: 'q-dbms-10',
    subject: 'dbms',
    question: 'In the CAP theorem, when a network Partition (P) occurs, a distributed system must trade off between:',
    options: ['Speed and Cost', 'Consistency and Availability', 'Atomicity and Durability', 'RAM and Disk'],
    answerIndex: 1,
    explanation: 'During a partition you must choose either Consistency (reject stale reads) or Availability (always answer).',
  },

  // Networks (10)
  {
    id: 'q-net-1',
    subject: 'networks',
    question: 'Which OSI layer does a standard network Router operate at?',
    options: ['Layer 1 (Physical)', 'Layer 2 (Data Link)', 'Layer 3 (Network)', 'Layer 4 (Transport)'],
    answerIndex: 2,
    explanation: 'Routers forward packets using IP addresses at Layer 3 (Network Layer).',
  },
  {
    id: 'q-net-2',
    subject: 'networks',
    question: 'What is the correct sequence of messages in a TCP 3-way handshake?',
    options: ['SYN → ACK → FIN', 'SYN → SYN-ACK → ACK', 'ACK → SYN → ACK', 'HELLO → OK → DONE'],
    answerIndex: 1,
    explanation: 'TCP connects via SYN (client) → SYN-ACK (server) → ACK (client).',
  },
  {
    id: 'q-net-3',
    subject: 'networks',
    question: 'Which HTTP status code means the user IS authenticated but lacks permission to access a resource?',
    options: ['400', '401', '403', '404'],
    answerIndex: 2,
    explanation: '403 Forbidden means credentials are known, but access is denied; 401 means authentication failed/missing.',
  },
  {
    id: 'q-net-4',
    subject: 'networks',
    question: 'Which protocol is connectionless and commonly preferred for live video streaming and online gaming?',
    options: ['TCP', 'UDP', 'SMTP', 'HTTPS'],
    answerIndex: 1,
    explanation: 'UDP skips connection setup and retransmissions, keeping latency very low for real-time apps.',
  },
  {
    id: 'q-net-5',
    subject: 'networks',
    question: 'How many usable host IP addresses exist inside a `/24` IPv4 subnet?',
    options: ['256', '254', '255', '128'],
    answerIndex: 1,
    explanation: '2⁸ = 256 total addresses minus Network and Broadcast addresses leaves 254 usable hosts.',
  },
  {
    id: 'q-net-6',
    subject: 'networks',
    question: 'Which protocol resolves a known IP address to its physical MAC address on a local LAN?',
    options: ['DNS', 'DHCP', 'ARP', 'ICMP'],
    answerIndex: 2,
    explanation: 'ARP (Address Resolution Protocol) maps IPv4 addresses to Layer 2 MAC addresses.',
  },
  {
    id: 'q-net-7',
    subject: 'networks',
    question: 'Which standard TCP port is used by SSH and SFTP?',
    options: ['21', '22', '25', '80'],
    answerIndex: 1,
    explanation: 'Both SSH and SFTP run encrypted over port 22.',
  },
  {
    id: 'q-net-8',
    subject: 'networks',
    question: 'Which technology lets multiple private home devices share one public IPv4 address?',
    options: ['NAT', 'ARP', 'SMTP', 'CORS'],
    answerIndex: 0,
    explanation: 'Network Address Translation (NAT) maps private IP:port pairs to a single public IP.',
  },
  {
    id: 'q-net-9',
    subject: 'networks',
    question: 'Which cable count formula calculates links in a Full Mesh topology with `n` nodes?',
    options: ['n − 1', 'n × 2', 'n(n − 1) / 2', 'n²'],
    answerIndex: 2,
    explanation: 'Every node connects to every other node once: n(n − 1) / 2 links.',
  },
  {
    id: 'q-net-10',
    subject: 'networks',
    question: 'Which HTTP method is specifically meant for PARTIAL updates to an existing resource?',
    options: ['GET', 'POST', 'PATCH', 'DELETE'],
    answerIndex: 2,
    explanation: 'PUT replaces a resource entirely, whereas PATCH modifies only the supplied fields.',
  },

  // OOP (4)
  {
    id: 'q-oop-1',
    subject: 'oop',
    question: 'Method overloading is an example of which type of polymorphism?',
    options: ['Runtime polymorphism', 'Compile-time polymorphism', 'Dynamic binding', 'Multiple inheritance'],
    answerIndex: 1,
    explanation: 'The compiler chooses the right overloaded method using parameter types and counts at compile time.',
  },
  {
    id: 'q-oop-2',
    subject: 'oop',
    question: 'Which statement is TRUE about interfaces compared to abstract classes in Java?',
    options: [
      'A class can implement multiple interfaces',
      'An interface can have private constructors',
      'A class can extend multiple abstract classes',
      'Interfaces cannot contain any default methods',
    ],
    answerIndex: 0,
    explanation: 'Java allows implementing multiple interfaces to share capabilities while avoiding the diamond problem of multiple class inheritance.',
  },
  {
    id: 'q-oop-3',
    subject: 'oop',
    question: 'Which OOP pillar bundles data and methods together while restricting direct access to internal fields?',
    options: ['Inheritance', 'Polymorphism', 'Encapsulation', 'Abstraction'],
    answerIndex: 2,
    explanation: 'Encapsulation wraps state inside a class and protects it via access modifiers and getters/setters.',
  },
  {
    id: 'q-oop-4',
    subject: 'oop',
    question: 'In which design pattern is a private constructor most commonly used?',
    options: ['Observer', 'Singleton', 'Decorator', 'Strategy'],
    answerIndex: 1,
    explanation: 'Singleton uses a private constructor so only one controlled instance of the class can be created.',
  },
  // Extra OS, Networks & SQL MCQs (40 → 50)
  {
    id: 'q-os-11',
    subject: 'os',
    question: 'Which RAID level copies identical data to 2 drives for safety with 50% usable space?',
    options: ['RAID 0', 'RAID 1', 'RAID 5', 'RAID 6'],
    answerIndex: 1,
    explanation: 'RAID 1 mirrors the exact same data onto another drive so you lose nothing if one fails.',
  },
  {
    id: 'q-os-12',
    subject: 'os',
    question: 'Which type of OS guarantees responses within strict deadlines (e.g., car airbags)?',
    options: ['Batch OS', 'Time-Sharing OS', 'Hard Real-Time OS', 'Mobile OS'],
    answerIndex: 2,
    explanation: 'A Hard RTOS must never miss its timing deadline.',
  },
  {
    id: 'q-os-13',
    subject: 'os',
    question: 'In Linux, what stores a file’s size, owner, permissions, and disk block pointers?',
    options: ['Inode', 'Swap space', 'Cache line', 'Stack frame'],
    answerIndex: 0,
    explanation: 'Every file in Linux is tracked by its inode metadata record.',
  },
  {
    id: 'q-net-11',
    subject: 'networks',
    question: 'Which sits in front of web servers to hide backend IPs and distribute traffic?',
    options: ['Reverse Proxy / Load Balancer', 'Hub', 'Modem', 'Bluetooth'],
    answerIndex: 0,
    explanation: 'A reverse proxy / load balancer manages incoming traffic and shields backend servers.',
  },
  {
    id: 'q-net-12',
    subject: 'networks',
    question: 'How big is a standard UDP header?',
    options: ['4 bytes', '8 bytes', '20 bytes', '64 bytes'],
    answerIndex: 1,
    explanation: 'UDP only stores source port, destination port, length, and checksum — 8 bytes total.',
  },
  {
    id: 'q-net-13',
    subject: 'networks',
    question: 'Which network covers a single home, lab, or small office?',
    options: ['WAN', 'MAN', 'LAN', 'Internet'],
    answerIndex: 2,
    explanation: 'LAN stands for Local Area Network — fast and limited to one building or room.',
  },
  {
    id: 'q-net-14',
    subject: 'networks',
    question: 'What is the standard Ethernet MTU (maximum packet size)?',
    options: ['512 bytes', '1024 bytes', '1500 bytes', '4096 bytes'],
    answerIndex: 2,
    explanation: 'Standard Ethernet frames carry up to 1500 bytes of payload.',
  },
  {
    id: 'q-sql-7',
    subject: 'sql',
    question: 'Which ranking function skips numbers after a tie (1, 2, 2, 4)?',
    options: ['ROW_NUMBER()', 'RANK()', 'DENSE_RANK()', 'COUNT()'],
    answerIndex: 1,
    explanation: 'RANK() leaves a gap after ties, while DENSE_RANK() keeps going smoothly (1, 2, 2, 3).',
  },
  {
    id: 'q-sql-8',
    subject: 'sql',
    question: 'Which subquery check handles NULL values safely when filtering out rows?',
    options: ['NOT IN', 'NOT EXISTS', '!= NULL', 'LIKE NULL'],
    answerIndex: 1,
    explanation: 'NOT IN returns 0 rows if any NULL appears in the list; NOT EXISTS works properly.',
  },
  {
    id: 'q-sql-9',
    subject: 'sql',
    question: 'Which SQL keyword adds clean if-else labels inside a SELECT query?',
    options: ['SWITCH', 'IFELSE', 'CASE WHEN', 'WHEN THEN'],
    answerIndex: 2,
    explanation: 'Standard SQL uses CASE WHEN condition THEN result ELSE fallback END.',
  },
  // Extra OOP MCQs (50 → 56)
  {
    id: 'q-oop-5',
    subject: 'oop',
    question: 'Where are newly created objects stored in memory in Java / C++ (with `new`)?',
    options: ['Stack', 'Heap', 'CPU Register', 'ROM'],
    answerIndex: 1,
    explanation: 'Objects created dynamically live on the Heap while reference variables sit on the Stack.',
  },
  {
    id: 'q-oop-6',
    subject: 'oop',
    question: 'In "House HAS Rooms" (rooms cannot exist without the house), which relationship is this?',
    options: ['Inheritance', 'Composition', 'Overloading', 'Abstraction'],
    answerIndex: 1,
    explanation: 'Composition is a strong HAS-A relationship where the child’s lifetime depends on the parent.',
  },
  {
    id: 'q-oop-7',
    subject: 'oop',
    question: 'What does the "S" in SOLID principles stand for?',
    options: ['Static Typing', 'Single Responsibility', 'Simple Inheritance', 'Shared State'],
    answerIndex: 1,
    explanation: 'Single Responsibility Principle states every class should have one main reason to change.',
  },
  {
    id: 'q-oop-8',
    subject: 'oop',
    question: 'Which block in exception handling runs even when there is a `return` inside `try`?',
    options: ['catch', 'throw', 'finally', 'else'],
    answerIndex: 2,
    explanation: 'The `finally` block always executes for cleanup like closing files or database connections.',
  },
  {
    id: 'q-oop-9',
    subject: 'oop',
    question: 'What happens if you modify a nested list inside a shallow copy of an object?',
    options: [
      'Only the copy changes',
      'Both original and copy change',
      'Compiler error',
      'Nested list gets deleted',
    ],
    answerIndex: 1,
    explanation: 'A shallow copy shares the same reference for nested mutable objects.',
  },
  {
    id: 'q-oop-10',
    subject: 'oop',
    question: 'Can you use the `this` keyword inside a `static` method?',
    options: ['Yes always', 'Only in Python', 'No — static methods have no object instance', 'Only in constructors'],
    answerIndex: 2,
    explanation: '`this` points to the current object, which does not exist inside a class-level static method.',
  },
];
