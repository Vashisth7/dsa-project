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
  {
    id: 'os-bankers-algorithm',
    subject: 'os',
    title: 'Banker’s Algorithm & Resource Allocation Graph',
    summary: 'Deadlock avoidance checks every resource request beforehand using Banker’s Algorithm to guarantee the system stays in a safe state.',
    keyPoints: [
      'Safe State: there exists at least one execution order (safe sequence) where every process can finish without deadlocking.',
      'Key matrices: `Allocation` (currently held), `Max` (peak claim), `Available` (free instances), and `Need = Max − Allocation`.',
      'Resource Allocation Graph (RAG): a cycle means deadlock ONLY for single-instance resources; for multi-instance resources, a cycle is necessary but not sufficient.',
      'Four handling strategies: Prevention, Avoidance (Banker’s), Detection & Recovery, and Ignorance (Ostrich Algorithm — used by most desktop OSes).',
    ],
    table: {
      title: 'Deadlock Handling Strategies',
      headers: ['Strategy', 'Approach', 'Example / Trade-off'],
      rows: [
        ['Prevention', 'Break 1 of 4 Coffman conditions', 'Global lock ordering (low utilization)'],
        ['Avoidance', 'Check safe state before granting', 'Banker’s Algorithm (needs Max upfront)'],
        ['Detection & Recovery', 'Allow, detect cycle, abort/rollback', 'Periodic wait-for graph scan'],
        ['Ignorance (Ostrich)', 'Pretend deadlocks rarely happen', 'Windows / Linux default for user apps'],
      ],
    },
    interviewQA: [
      {
        q: 'What is the time complexity of Banker’s Algorithm safety check?',
        a: 'O(m × n²), where n is the number of processes and m is the number of resource types.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'os-classic-sync-problems',
    subject: 'os',
    title: 'Classic Synchronization Problems & Monitors',
    summary: 'Bounded Buffer, Readers-Writers, and Dining Philosophers model real-world concurrency bugs like race conditions, starvation, and deadlock.',
    keyPoints: [
      'Producer-Consumer (Bounded Buffer): uses 1 mutex + 2 counting semaphores (`empty = N`, `full = 0`) so producers wait when full and consumers wait when empty.',
      'Readers-Writers: multiple readers can read concurrently, while writers need exclusive access — watch out for writer starvation.',
      'Dining Philosophers: 5 philosophers sharing 5 forks; break circular wait (pick lower-numbered fork first, or limit 4 diners) to avoid deadlock.',
      'Monitor: high-level language construct wrapping shared data, implicit lock, and condition variables (`wait` / `signal`).',
      'Priority Inversion: a high-priority task gets blocked waiting on a lock held by a lower-priority task; solved via Priority Inheritance.',
    ],
    table: {
      title: 'Synchronization Primitives',
      headers: ['Primitive', 'Ownership?', 'Wait Behavior', 'Typical Use'],
      rows: [
        ['Mutex', 'Yes (locker unlocks)', 'Sleeps / yields CPU', 'Protecting shared state'],
        ['Spinlock', 'Yes', 'Busy-waits in a loop', 'Very short kernel critical sections'],
        ['Semaphore', 'No (any thread signals)', 'Sleeps on counter = 0', 'Pools & producer-consumer signaling'],
        ['Monitor', 'Implicit compiler lock', 'Condition variable queues', 'Java `synchronized` / OOP safety'],
      ],
    },
    interviewQA: [
      {
        q: 'In Producer-Consumer, why must `wait(empty)` come BEFORE `wait(mutex)`?',
        a: 'If you lock the mutex first while the buffer is full, the producer sleeps holding the mutex and the consumer can never enter to free a slot — instant deadlock.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'infosys', 'cognizant', 'ltimindtree', 'deloitte'],
  },
  {
    id: 'os-cache-memory-hierarchy',
    subject: 'os',
    title: 'Memory Hierarchy, CPU Caching & Locality',
    summary: 'OS and CPU hardware layer fast tiny caches above large slower RAM and disk to exploit Locality of Reference.',
    keyPoints: [
      'Speed order (fastest → slowest): CPU Registers → L1 → L2 → L3 Cache → RAM → SSD → HDD.',
      'Temporal Locality: recently accessed data is likely to be accessed again soon (e.g., loop counters).',
      'Spatial Locality: addresses near a recently accessed address will likely be accessed next (e.g., scanning an array row-by-row).',
      'Write-Through updates cache and RAM together (safer, slower); Write-Back marks cache line dirty and writes to RAM on eviction (faster).',
      'Working Set Model tracks the active pages a process needs right now to detect and prevent thrashing.',
    ],
    table: {
      title: 'Cache Write Policies',
      headers: ['Policy', 'When RAM Updates', 'Pros', 'Cons'],
      rows: [
        ['Write-Through', 'Immediately on every write', 'Simple & always consistent', 'Higher write latency'],
        ['Write-Back', 'When cache line is evicted', 'Fast repeated writes', 'Needs dirty bit; complex recovery'],
      ],
    },
    interviewQA: [
      {
        q: 'Why is summing a 2D array row-by-row faster than column-by-column in C/C++?',
        a: 'C/C++ stores 2D arrays in row-major order, so row-by-row iteration hits contiguous memory and maximizes CPU cache spatial locality.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'tcs', 'infosys', 'accenture', 'hcl'],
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
  {
    id: 'dbms-functional-dependency',
    subject: 'dbms',
    title: 'Functional Dependencies, Closure & Keys',
    summary: 'Functional dependencies (X → Y) mathematically capture column relationships and let you prove candidate keys and lossless decompositions.',
    keyPoints: [
      'X → Y means whenever two rows agree on X, they must agree on Y (trivial if Y ⊆ X).',
      'Armstrong’s Axioms: Reflexivity (Y ⊆ X ⇒ X → Y), Augmentation (X → Y ⇒ XZ → YZ), Transitivity (X → Y, Y → Z ⇒ X → Z).',
      'Attribute Closure (X+): compute all attributes functionally determined by X; if X+ contains every column, X is a Super Key.',
      'Good decomposition goals: Lossless Join (no spurious tuples on JOIN) and Dependency Preservation (constraints checkable locally).',
    ],
    interviewQA: [
      {
        q: 'How do you find if a decomposition into R1 and R2 is lossless?',
        a: 'The common attributes (R1 ∩ R2) must be a super key of either R1 or R2 (i.e., (R1 ∩ R2) → R1 or (R1 ∩ R2) → R2).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'cognizant', 'hcl', 'epam', 'zoho'],
  },
  {
    id: 'dbms-recovery-wal',
    subject: 'dbms',
    title: 'Crash Recovery, WAL & Checkpoints',
    summary: 'Databases survive sudden power cuts by logging changes sequentially before updating data pages and replaying logs on restart.',
    keyPoints: [
      'Write-Ahead Logging (WAL): log records MUST hit disk before the corresponding modified data pages are flushed.',
      'UNDO rolls back uncommitted transactions (Atomicity); REDO reapplies committed transactions missing from disk (Durability).',
      'Checkpoints periodically flush dirty pages and record active transactions so recovery does not scan from the beginning of time.',
      'Shadow Paging keeps a separate shadow copy of page tables instead of mutating in place, avoiding traditional undo logs.',
    ],
    table: {
      title: 'Recovery Actions on Crash',
      headers: ['Transaction State at Crash', 'Recovery Action', 'Why'],
      rows: [
        ['Committed before crash', 'REDO', 'Guarantee Durability if pages weren’t flushed'],
        ['Uncommitted at crash', 'UNDO', 'Guarantee Atomicity if dirty pages hit disk'],
        ['Committed before checkpoint', 'Nothing', 'Already persisted safely to disk'],
      ],
    },
    interviewQA: [
      {
        q: 'Why is WAL faster than updating B+ Tree data pages synchronously on every commit?',
        a: 'WAL uses sequential append-only disk writes, whereas updating scattered B+ Tree pages causes slow random disk I/O.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys'],
  },
  {
    id: 'dbms-sharding-replication',
    subject: 'dbms',
    title: 'Partitioning, Sharding & Replication',
    summary: 'Scaling databases beyond one server relies on splitting data (partitioning/sharding) and copying it (replication) for throughput and fault tolerance.',
    keyPoints: [
      'Vertical Partitioning splits columns (e.g., move large profile blobs to a separate table); Horizontal Partitioning splits rows by key/range.',
      'Sharding is horizontal partitioning across multiple database servers — pick a high-cardinality shard key to avoid hotspots.',
      'Primary-Replica Replication: writes go to Primary, reads scale across Read Replicas (async replication can cause brief replication lag).',
      'Connection Pooling reuses open DB connections instead of paying TCP + auth setup per request.',
    ],
    table: {
      title: 'Scaling Techniques Compared',
      headers: ['Technique', 'Main Goal', 'Trade-off'],
      rows: [
        ['Read Replicas', 'Scale heavy SELECT traffic', 'Eventual consistency / replication lag'],
        ['Sharding', 'Scale writes & storage horizontally', 'Hard cross-shard JOINs & transactions'],
        ['Vertical Partitioning', 'Keep hot rows compact in RAM', 'Needs extra JOIN for split columns'],
      ],
    },
    interviewQA: [
      {
        q: 'What happens if a user updates their profile and immediately refreshes against a read replica?',
        a: 'Due to async replication lag they might see stale data; read-your-own-writes routes recent writers briefly to the Primary.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'cognizant', 'persistent', 'zoho', 'ltimindtree'],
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
  {
    id: 'net-http-evolution',
    subject: 'networks',
    title: 'HTTP/1.1 vs HTTP/2 vs HTTP/3 (QUIC)',
    summary: 'Each generation of HTTP cut latency by eliminating redundant handshakes, compressing headers, and fixing head-of-line blocking.',
    keyPoints: [
      'HTTP/1.1: text-based, persistent connections (keep-alive), but suffers from HTTP Head-of-Line (HOL) blocking — browsers open ~6 TCP connections.',
      'HTTP/2: binary framing, HPACK header compression, and multiplexing many requests over 1 TCP connection (still suffers TCP-level HOL blocking on packet loss).',
      'HTTP/3: runs over QUIC (UDP-based) with built-in TLS 1.3, independent streams (no TCP HOL blocking), and fast 0-RTT/1-RTT handshakes.',
    ],
    table: {
      title: 'HTTP Versions at a Glance',
      headers: ['Feature', 'HTTP/1.1', 'HTTP/2', 'HTTP/3'],
      rows: [
        ['Transport', 'TCP', 'TCP', 'QUIC (over UDP)'],
        ['Format', 'Plain text', 'Binary frames', 'Binary frames'],
        ['Multiplexing', 'No (pipelining brittle)', 'Yes (1 TCP conn)', 'Yes (independent streams)'],
        ['HOL Blocking', 'Application + TCP', 'TCP only', 'Eliminated'],
      ],
    },
    interviewQA: [
      {
        q: 'Why does HTTP/3 switch from TCP to UDP?',
        a: 'TCP forces in-order delivery across all multiplexed streams, so one lost packet stalls everything; QUIC over UDP isolates streams cleanly.',
      },
    ],
    companies: ['epam', 'zoho', 'deloitte', 'accenture', 'cognizant', 'persistent'],
  },
  {
    id: 'net-websockets-polling',
    subject: 'networks',
    title: 'WebSockets, Polling, SSE & Webhooks',
    summary: 'Standard HTTP is client-initiated request-response; real-time apps like chat, notifications, and live scores use specialized delivery patterns.',
    keyPoints: [
      'Short Polling: client asks server every N seconds (simple, wastes bandwidth on empty responses).',
      'Long Polling: server holds the request open until new data arrives or it times out.',
      'SSE (Server-Sent Events): one-way server → browser stream over standard HTTP (great for live feeds & AI token streaming).',
      'WebSockets (`ws://` / `wss://`): full-duplex two-way persistent connection upgraded via HTTP `101 Switching Protocols`.',
      'Webhooks: server-to-server HTTP POST callbacks triggered by events (e.g., Stripe payment confirmation).',
    ],
    table: {
      title: 'Real-Time Web Patterns',
      headers: ['Pattern', 'Direction', 'Best For'],
      rows: [
        ['Short / Long Polling', 'Client pulls', 'Simple low-frequency checks'],
        ['SSE', 'Server → Client (1-way)', 'Dashboards, stock tickers, LLM streaming'],
        ['WebSocket', 'Bidirectional (full-duplex)', 'Chat apps, multiplayer games, whiteboards'],
        ['Webhook', 'Server → Server callback', 'Payment events, CI/CD triggers'],
      ],
    },
    interviewQA: [
      {
        q: 'When would you choose SSE over WebSockets?',
        a: 'When updates only flow server → client; SSE runs over plain HTTP with built-in browser reconnection and works easily through proxies.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys', 'accenture'],
  },
  {
    id: 'net-error-routing-protocols',
    subject: 'networks',
    title: 'Error Detection (CRC) & Routing Protocols',
    summary: 'Links catch bit flips with checksums/CRC, while routers share topology knowledge using RIP, OSPF, and BGP.',
    keyPoints: [
      'Error Detection: Parity bit (odd/even count), Internet Checksum (used in TCP/IP), and CRC (polynomial division, catches burst errors at Data Link layer).',
      'Error Correction: Hamming Code detects and corrects single-bit errors using redundant parity bits.',
      'Distance Vector (RIP): Bellman-Ford algorithm, shares routing table with neighbors using hop count metric (max 15 hops).',
      'Link State (OSPF): Dijkstra’s algorithm, floods link costs so every router builds the full shortest-path map.',
      'Path Vector (BGP): routes packets across Autonomous Systems (AS) powering the global Internet.',
    ],
    interviewQA: [
      {
        q: 'RIP vs OSPF algorithm and metric?',
        a: 'RIP uses Bellman-Ford with hop count; OSPF uses Dijkstra’s shortest-path algorithm with link cost (bandwidth).',
      },
    ],
    companies: ['tcs', 'wipro', 'hcl', 'techm', 'infosys', 'cognizant', 'epam'],
  },

  // ================= OOP (15 — Comprehensive Theory) =================
  {
    id: 'oop-four-pillars',
    subject: 'oop',
    title: 'The 4 Pillars of OOP',
    summary:
      'Object-Oriented Programming (OOP) organizes complex software around self-contained objects that bundle state (fields/attributes) and behavior (methods) together. Its four core pillars — Encapsulation, Abstraction, Inheritance, and Polymorphism — make large codebases easier to reason about, secure, test, reuse, and extend without rewriting working logic.',
    keyPoints: [
      'Encapsulation (Data Protection): Wrap variables and the methods that manipulate them inside one class, then hide internal fields with `private` or `protected` access modifiers. Callers interact only through validated getters/setters or domain methods (for example, `withdraw(amount)` rejects negative amounts so a bank balance can never become corrupted).',
      'Abstraction (Simplicity): Show only WHAT an object can do while hiding HOW it works internally. Think of driving a car: you press the brake pedal without needing to know how hydraulic fluid pushes the calipers. In code, you achieve abstraction using `abstract` classes and `interface` contracts.',
      'Inheritance (Code Reuse — IS-A): A child/derived class automatically inherits fields and methods from a parent/base class so you avoid repeating shared logic. For example, `Circle` and `Rectangle` both extend `Shape` and reuse `getName()` and color handling while adding their own specific geometry.',
      'Polymorphism (One Interface, Many Forms): The same method call produces different behavior depending on the arguments (compile-time overloading) or the actual object type at runtime (runtime overriding). Calling `shape.area()` works cleanly on a list containing circles, squares, and triangles without any `if/else` chain.',
      'How the 4 Pillars Work Together in Real Projects: Encapsulation guards invariants inside each class, Abstraction hides implementation details behind interfaces, Inheritance shares common structure across closely related types, and Polymorphism lets higher-level code operate cleanly on base types or interfaces.',
      'Common Beginner Trap: Never confuse Encapsulation with Abstraction. Encapsulation is about restricting direct access to data (access modifiers + bundling); Abstraction is about designing clean high-level APIs that hide low-level mechanics.',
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
      {
        q: 'Can you achieve polymorphism without inheritance?',
        a: 'Yes! Compile-time polymorphism (method overloading and operator overloading in C++) works inside a single class without inheritance. Runtime polymorphism usually requires inheritance or interfaces.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'deloitte', 'epam', 'zoho', 'persistent', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-overloading-overriding',
    subject: 'oop',
    title: 'Method Overloading vs Method Overriding',
    summary:
      'Overloading achieves compile-time (static) polymorphism inside one class by reusing a method name with different parameter lists. Overriding achieves runtime (dynamic) polymorphism across a parent-child hierarchy by letting a child class supply its own implementation for an inherited method with the exact same signature.',
    keyPoints: [
      'Method Overloading (Same Name, Different Parameters): Multiple methods share a name in the same class, distinguished by parameter count, parameter data types, or parameter order (for example, `sum(int, int)`, `sum(int, int, int)`, `sum(double, double)`). The compiler picks the exact match before the program runs.',
      'Return Type Rule in Overloading: Changing ONLY the return type (e.g., `int f()` vs `double f()`) causes a compile error because the caller might ignore the return value, leaving the compiler unable to tell which version you meant.',
      'Method Overriding (Exact Same Signature): A subclass redefines a parent method with the identical name and parameter list (and covariant return type in Java/C++). Always attach `@Override` (Java) or `override` (C++) so the compiler catches accidental typos in the signature.',
      'Visibility & Restrictions in Overriding: A child method cannot narrow visibility (cannot override `public` with `private`). `private`, `static`, and `final` methods cannot be overridden in Java — redefining a `static` method in a child class is called method hiding, not overriding.',
      'Runtime Dispatch Mechanism: When you write `Animal a = new Dog(); a.speak();`, the compiler checks that `Animal` has `speak()`, while at runtime the JVM (or C++ `vtable`) inspects the real object (`Dog`) and executes `Dog.speak()`.',
      'C++ Keyword Requirement: In Java, non-static methods are virtual by default. In C++, a base method is NOT overridable dynamically unless marked `virtual` in the parent class.',
    ],
    table: {
      title: 'Overloading vs Overriding',
      headers: ['Aspect', 'Method Overloading', 'Method Overriding'],
      rows: [
        ['Polymorphism Type', 'Compile-time (static)', 'Runtime (dynamic)'],
        ['Parameters', 'Must be different', 'Must be identical'],
        ['Inheritance Needed?', 'No (same class)', 'Yes (parent & child)'],
        ['Return Type', 'Can differ (with diff params)', 'Same or covariant'],
        ['Binding Time', 'Resolved by compiler', 'Resolved at runtime via object type'],
      ],
    },
    interviewQA: [
      {
        q: 'What is a virtual function in C++?',
        a: 'A member function declared with `virtual` so calls through a base pointer or reference dispatch to the derived class override at runtime instead of using the pointer’s static type.',
      },
      {
        q: 'Can you overload the `main()` method in Java?',
        a: 'Yes, you can write extra `main(...)` methods with different parameters, though the JVM always starts execution from `public static void main(String[] args)`.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'ltimindtree', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-abstract-vs-interface',
    subject: 'oop',
    title: 'Abstract Class vs Interface',
    summary:
      'Both abstract classes and interfaces express abstraction and prevent direct instantiation, but they solve different design problems. An abstract class models an IS-A family sharing common state and partial code, whereas an interface models a CAN-DO capability contract that unrelated classes can freely adopt.',
    keyPoints: [
      'Inheritance Limits: A class can `extend` only ONE abstract class (single class inheritance), avoiding conflicting state. However, it can `implement` any number of interfaces simultaneously (`class Duck implements Flyable, Swimmable`).',
      'State & Constructors: Abstract classes can store mutable instance fields (`private int speed`), define constructors (called via `super()` when constructing a child), and mix concrete helper methods with abstract methods. Traditional interfaces hold only `public static final` constants and no constructors.',
      'Modern Interface Evolution (Java 8+): Interfaces may now include `default` methods (with bodies so existing classes do not break when evolving an API), `static` helpers, and Java 9+ `private` helper methods inside the interface.',
      'When to Pick Abstract Class: Related classes share core state or boilerplate logic (e.g., `Vehicle` holding `fuelLevel`, `engineOn()`, and abstract `drive()`).',
      'When to Pick Interface: Unrelated classes share a role or behavior contract (e.g., `Comparable`, `Serializable`, `PaymentProcessor`, `Logger`). Using interfaces also makes unit testing trivial because you can plug in mock implementations.',
      'Real-World Combination: Production Java frameworks (like Spring and JDK Collections) combine both — an interface defines the public contract (`List`), an abstract class shares common boilerplate (`AbstractList`), and concrete classes specialize storage (`ArrayList`, `LinkedList`).',
    ],
    table: {
      title: 'Abstract Class vs Interface',
      headers: ['Feature', 'Abstract Class', 'Interface'],
      rows: [
        ['Multiple Inheritance', 'No (single extend)', 'Yes (multiple implement)'],
        ['Constructors', 'Yes (run via super())', 'No'],
        ['Fields', 'Any (private, static, mutable)', 'Public static final constants'],
        ['Method Access', 'public, protected, package, private', 'public (private helpers in Java 9+)'],
        ['Best Fit', 'Closely related IS-A classes', 'Unrelated classes sharing CAN-DO contract'],
      ],
    },
    interviewQA: [
      {
        q: 'Why does Java disallow multiple class inheritance?',
        a: 'To avoid the Diamond Problem — ambiguity over which parent’s mutable state or method implementation a subclass should inherit.',
      },
      {
        q: 'Can an abstract class have zero abstract methods?',
        a: 'Yes! Marking a class `abstract` with only concrete methods simply prevents callers from instantiating the incomplete base directly.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'deloitte', 'ltimindtree', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-constructors-keywords',
    subject: 'oop',
    title: 'Constructors, Static/Final & Access Modifiers',
    summary:
      'Constructors guarantee every newly created object starts in a valid state, access modifiers enforce encapsulation boundaries across classes and packages, and keywords like `static` and `final`/`const` control memory ownership, immutability, and inheritance rules.',
    keyPoints: [
      'Constructor Basics: A constructor shares the exact class name, has NO return type (not even `void`), and runs automatically whenever `new` allocates an object. If you write zero constructors, the compiler inserts a default no-arg constructor; once you add a parameterized constructor, that free default disappears.',
      'Constructor Types & Chaining: Default (no args), Parameterized (passes initial data), and Copy Constructor (clones an existing object — critical in C++ to prevent shallow-copy bugs). Use `this(...)` to chain constructors in the same class and `super(...)` to initialize the parent first.',
      'Access Modifiers (Strictest → Widest): `private` (same class only), default/package-private (same package), `protected` (same package + subclasses anywhere), and `public` (accessible everywhere). Start fields as `private` and widen only when needed.',
      '`static` Keyword (Class-Level Ownership): Static fields and methods belong to the class itself rather than individual objects — only ONE copy exists in memory, shared across every instance (e.g., `Math.sqrt()`, object counters, global constants). Static methods cannot read non-static instance fields directly.',
      '`final` (Java) / `const` (C++): A `final` variable can be assigned only once (constant reference); a `final` method cannot be overridden by subclasses; a `final` class (like Java’s `String`) cannot be extended at all.',
      'Execution Order Trap (Java): Static blocks run once when the class first loads → instance initializer blocks and field defaults run on each `new` → parent constructor runs → child constructor body runs last.',
    ],
    interviewQA: [
      {
        q: 'Can a constructor be private?',
        a: 'Yes! Private constructors are used in the Singleton design pattern, factory methods, and static utility classes so external code cannot instantiate them directly.',
      },
      {
        q: 'Can a constructor be `static` or `final` in Java?',
        a: 'No. Constructors initialize specific instances (so they cannot be `static`), and constructors are never inherited (so `final` or `abstract` makes no sense on them).',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-class-object',
    subject: 'oop',
    title: 'Class vs Object & Memory Allocation',
    summary:
      'A class is a logical blueprint that defines what data and actions a type has, while an object is a concrete instance built from that blueprint in memory at runtime. Understanding how references live on the Stack while object state lives on the Heap explains null pointer bugs, aliasing, and garbage collection.',
    keyPoints: [
      'Blueprint vs Real Instance: Think of a class as an architectural house blueprint — it occupies no land. Each object built with `new House()` is an actual house occupying real memory with its own rooms, paint color, and address.',
      'Zero Instance Memory for Class Definition: Writing a class stores only class metadata once in the Method Area / Metaspace. Actual field memory is allocated only when you instantiate objects with `new`.',
      'Stack vs Heap Split (Java / C# / Python): In `Car c1 = new Car("Red");`, the local reference variable `c1` lives on the fast Stack and holds a memory address, while the `Car` object itself lives on the Heap. Assigning `Car c2 = c1;` copies ONLY the address — both variables point to the exact same object!',
      'C++ Difference: In C++, you can allocate objects directly on the Stack (`Car c1("Red");` — auto-destroyed when scope ends) OR on the Heap (`Car* p = new Car("Red");` — prefer smart pointers like `std::unique_ptr`).',
      'Multiple Independent Objects: Creating `new Car("Red")` and `new Car("Blue")` allocates two completely separate Heap blocks. Mutating `c1.color` never changes `c2.color` unless both variables alias the same address.',
      'Null Reference Trap: Declaring `Car c;` (or `Car c = null;`) creates a reference pointing nowhere. Calling `c.drive()` throws `NullPointerException` (Java) or undefined behavior / crash (C++).',
    ],
    table: {
      title: 'Class vs Object',
      headers: ['Feature', 'Class', 'Object'],
      rows: [
        ['What is it?', 'Logical blueprint / template', 'Real working runtime instance'],
        ['Memory used?', 'Metadata only (loaded once)', 'Yes — allocated per instance on Heap'],
        ['Quantity', 'Declared once', 'Created as many times as needed'],
        ['Example', 'Car (design)', 'My red Honda City at 0x4A10'],
      ],
    },
    interviewQA: [
      {
        q: 'Can you have a class without objects?',
        a: 'Yes! Utility classes (like Java’s `Math` or `Collections`) hold only `static` methods and never need to be instantiated.',
      },
      {
        q: 'What happens if you write `Student s2 = s1;` and modify `s2.name`?',
        a: 'In Java/Python, both `s1` and `s2` hold the same object reference, so `s1.name` changes too! To get a separate object, you must create a copy.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-inheritance-types',
    subject: 'oop',
    title: 'Types of Inheritance & Diamond Problem',
    summary:
      'Inheritance lets a subclass reuse and specialize behavior from a superclass. Interviews frequently test all five inheritance shapes plus the classic Diamond Problem — understanding how C++ and Java handle multiple inheritance ambiguity prevents one of the most common OOP traps.',
    keyPoints: [
      'Single Inheritance (`A → B`): One child inherits from one parent — the simplest and cleanest hierarchy (e.g., `Dog extends Animal`).',
      'Multilevel Inheritance (`A → B → C`): A chain where a child becomes a parent to another class (`Puppy extends Dog extends Animal`). Keep chains shallow (2–3 levels max) so code stays easy to follow.',
      'Hierarchical Inheritance (`A → B`, `A → C`): Multiple sibling classes share one common parent (`Circle` and `Rectangle` both extend `Shape`).',
      'Multiple Inheritance (`A & B → C`): One class inherits from two parents simultaneously. Supported for classes in C++ and Python, but disallowed for classes in Java/C# to avoid state ambiguity.',
      'Hybrid Inheritance: A combination of two or more shapes (typically Hierarchical + Multiple), which naturally produces the diamond shape.',
      'The Diamond Problem Explained: Suppose `B` and `C` both inherit `A`, and `D` inherits from both `B` and `C`. If `A` defines `greet()` or a field `x`, then `D` gets TWO conflicting copies of `A`! Calling `d.greet()` is ambiguous unless the language resolves it.',
      'How Languages Solve It: C++ uses `virtual` inheritance (`class B : virtual public A`) so `D` receives exactly one shared `A` sub-object. Java solves it by allowing multiple `interface` inheritance (if two interfaces supply conflicting `default` methods, the implementing class must explicitly override and pick one). Python uses C3 Linearization (Method Resolution Order — check via `ClassName.mro()`).',
    ],
    interviewQA: [
      {
        q: 'How does C++ solve the Diamond Problem?',
        a: 'Using `virtual` inheritance (`class B : virtual public A` and `class C : virtual public A`) so `D` inherits only one shared copy of base class `A`.',
      },
      {
        q: 'What if two Java interfaces have the exact same `default` method?',
        a: 'The compiler forces the implementing class to override the method itself and optionally delegate via `InterfaceA.super.method()`.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'zoho', 'persistent'],
  },
  {
    id: 'oop-composition-aggregation',
    subject: 'oop',
    title: 'IS-A vs HAS-A (Association, Aggregation, Composition)',
    summary:
      'Inheritance (IS-A) is often overused by beginners. Real software systems stay far cleaner when you model relationships using HAS-A object links — choosing the right lifetime coupling among Association, Aggregation, and Composition.',
    keyPoints: [
      'Inheritance (IS-A): Use ONLY when the child truly IS a specialized version of the parent and can replace it anywhere (`Manager IS-A Employee`). Do NOT extend `Engine` just to make a `Car` reuse `start()`!',
      'Association (Uses-A): A general, loose connection where two classes collaborate but have completely independent lifetimes (`Doctor ↔ Patient`, `Teacher ↔ Student`).',
      'Aggregation (Weak HAS-A): A "whole-part" link where the parts can survive independently if the container is destroyed. Example: a `Department` HAS `Professors` — if the department closes, the professors still exist and move elsewhere.',
      'Composition (Strong HAS-A): A tight "owns-a" link where the container creates and owns the lifecycle of its parts. Example: a `House` HAS `Rooms`, or an `Order` HAS `OrderItems` — deleting the house destroys its rooms too.',
      'Why "Favor Composition Over Inheritance": Deep inheritance trees become fragile because any change in a parent silently ripples through every subclass, and a class can only inherit once. With composition, you hold an interface field (e.g., `PaymentStrategy`) and can swap behaviors cleanly at runtime.',
      'Interview Tip: When asked how to design a `Car`, put `Engine`, `BrakeSystem`, and `Wheels` as fields inside `Car` (Composition) rather than extending them.',
    ],
    table: {
      title: 'Association vs Aggregation vs Composition',
      headers: ['Relationship', 'Meaning', 'Part Survives Parent Delete?', 'Example'],
      rows: [
        ['Association', 'Uses / communicates', 'Yes (independent)', 'Teacher ↔ Student'],
        ['Aggregation', 'Weak HAS-A', 'Yes', 'Department ◇── Teacher'],
        ['Composition', 'Strong HAS-A (owns)', 'No (destroyed together)', 'House ◆── Room'],
        ['Inheritance', 'IS-A subtype', 'N/A (class hierarchy)', 'Dog ──▷ Animal'],
      ],
    },
    interviewQA: [
      {
        q: 'Why do developers say "favor composition over inheritance"?',
        a: 'Composition keeps classes loosely coupled, lets you swap behavior at runtime, avoids deep fragile parent chains, and makes unit testing much easier.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys', 'accenture', 'cognizant'],
  },
  {
    id: 'oop-solid',
    subject: 'oop',
    title: 'SOLID Principles (Simple Real-World Guide)',
    summary:
      'SOLID is a set of five practical object-oriented design guidelines coined to prevent rigid, fragile, tangled codebases. Applying them makes adding new features safe, keeps classes focused, and dramatically improves readability and unit testability.',
    keyPoints: [
      'S — Single Responsibility Principle (SRP): A class should have ONE primary job and only one reason to change. Bad: a `User` class handling profile data, SQL queries, password hashing, AND welcome emails. Good: separate `User`, `UserRepository`, and `EmailService`.',
      'O — Open/Closed Principle (OCP): Software entities should be OPEN for extension (adding new behavior) but CLOSED for modifying existing tested code. Instead of editing a giant `if (type == "UPI") ... else if (type == "CARD") ...` block every time a payment method launches, define a `PaymentMethod` interface and add a new implementing class.',
      'L — Liskov Substitution Principle (LSP): Any child class must work seamlessly everywhere its parent class is expected without breaking assumptions. Classic violation: `Penguin extends Bird` where `Bird.fly()` throws `UnsupportedOperationException`! Fix it by splitting `FlyingBird` or using a `Flyable` interface.',
      'I — Interface Segregation Principle (ISP): Clients should never be forced to implement methods they do not use. Split one bloated `Worker` interface (`work()`, `eat()`, `chargeBattery()`) into small focused interfaces (`Workable`, `Feedable`, `Rechargeable`).',
      'D — Dependency Inversion Principle (DIP): High-level business logic should depend on abstractions (interfaces), NOT hardcoded low-level concrete classes. Pass `NotificationSender` into `OrderService` via constructor injection instead of calling `new SmtpEmailSender()` directly inside.',
      'Pragmatic Warning: Apply SOLID where change or complexity actually exists — over-engineering a 30-line script into 12 tiny interfaces violates KISS and hurts clarity.',
    ],
    interviewQA: [
      {
        q: 'Give one easy example of Single Responsibility Principle.',
        a: 'Keep User data, Email sending, and PDF invoice generation in 3 separate classes instead of one giant User class so changing the email template never risks breaking billing.',
      },
      {
        q: 'How does Dependency Inversion relate to Dependency Injection?',
        a: 'DIP is the design principle (depend on interfaces); Dependency Injection is the technique (passing the concrete implementation in from outside via constructor or setter).',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'ltimindtree', 'zoho', 'persistent', 'infosys', 'cognizant'],
  },
  {
    id: 'oop-exception-handling',
    subject: 'oop',
    title: 'Exception Handling (try, catch, finally, throw)',
    summary:
      'Exception handling separates normal business logic from error recovery so runtime failures (missing files, invalid input, division by zero, network timeouts) are handled gracefully with clear diagnostics instead of crashing the entire application.',
    keyPoints: [
      '`try`, `catch`, and `finally`: Put risky code inside `try`, handle specific errors cleanly inside ordered `catch` blocks (most specific FIRST, general `Exception` LAST!), and put guaranteed cleanup (closing DB connections, files, sockets) inside `finally`.',
      'Try-With-Resources (Java) / `using` (C#) / `with` (Python): Modern languages automatically close resources implementing `AutoCloseable` even when an exception occurs — safer and cleaner than manual `finally` close logic.',
      '`throw` vs `throws`: `throw` executes right now inside a method body to raise a single exception instance (`throw new IllegalArgumentException("Negative age");`). `throws` sits on a method signature to warn callers that this method might propagate listed checked exceptions.',
      'Checked vs Unchecked Exceptions (Java): Checked exceptions (`IOException`, `SQLException`) represent recoverable external problems and the compiler forces you to handle or declare them. Unchecked exceptions (`NullPointerException`, `IndexOutOfBoundsException`) extend `RuntimeException` and signal programming bugs.',
      'Best Practices: Never write an empty `catch (Exception e) {}` block that silently swallows failures! Log context and either recover meaningfully or rethrow a clear domain exception. Avoid using exceptions for normal loop/if-else control flow because building stack traces is expensive.',
      'Custom Exceptions: Extend `RuntimeException` (or `Exception`) to model domain errors clearly (e.g., `InsufficientBalanceException`) so API layers can return exact HTTP status codes like `400` or `404`.',
    ],
    interviewQA: [
      {
        q: 'Does the `finally` block run even if there is a `return` inside `try`?',
        a: 'Yes! `finally` executes right before control leaves the method (only skipped if the JVM crashes, exits via `System.exit()`, or the thread is killed).',
      },
      {
        q: 'Error vs Exception in Java?',
        a: '`Error` signals severe JVM/system problems apps normally cannot recover from (e.g., `OutOfMemoryError`, `StackOverflowError`); `Exception` represents conditions an application may catch and handle.',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'epam', 'zoho', 'persistent', 'hcl'],
  },
  {
    id: 'oop-shallow-deep-copy',
    subject: 'oop',
    title: 'Shallow Copy vs Deep Copy',
    summary:
      'Duplicating an object can either copy only top-level values and share nested references (Shallow Copy), or recursively duplicate every nested mutable object into brand-new memory (Deep Copy). Mixing these up creates sneaky bugs where editing a copy silently corrupts the original.',
    keyPoints: [
      'Shallow Copy (Default): Copies primitive fields (`int`, `boolean`) by value, but copies object/array/list fields as REFERENCES pointing to the exact same Heap address. It is fast and uses minimal memory, but mutating a nested list changes both objects simultaneously!',
      'Deep Copy (Fully Independent): Allocates brand-new Heap memory for the top-level object AND recursively clones every nested mutable object, array, map, or pointer. Editing the copy never touches the original.',
      'When Shallow Copy Is Safe: If every field is either primitive or truly immutable (like Java `String` or `Integer`), a shallow copy behaves identically to a deep copy at a fraction of the cost.',
      'C++ Rule of Three / Five: If a C++ class holds a raw pointer (`new[]`), the compiler’s default copy constructor performs a shallow copy — leading to BOTH shared-state corruption AND a double-free crash when both destructors call `delete` on the same address!',
      'How to Perform Deep Copy in Practice: Write an explicit Copy Constructor (best & safest), use `copy.deepcopy(obj)` in Python, `structuredClone(obj)` in JavaScript, or clone nested collections explicitly in Java.',
      'Circular Reference Edge Case: In graph-like objects where A references B and B references A, a naive recursive deep copy causes infinite recursion (`StackOverflowError`). Track visited objects in a map to preserve cycles safely.',
    ],
    table: {
      title: 'Shallow Copy vs Deep Copy',
      headers: ['Aspect', 'Shallow Copy', 'Deep Copy'],
      rows: [
        ['Nested mutable objects', 'Shares SAME memory reference', 'Clones into BRAND-NEW memory'],
        ['Speed & Memory', 'Faster, less RAM', 'Slower, more RAM'],
        ['Side-effect risk', 'High (mutating copy hits original)', 'None (100% independent)'],
        ['Example in JS / Python', '`{...obj}` / `copy.copy()`', '`structuredClone()` / `copy.deepcopy()`'],
      ],
    },
    interviewQA: [
      {
        q: 'When is a shallow copy risky?',
        a: 'Whenever your object holds mutable nested fields such as arrays, lists, maps, or raw pointers — and especially in C++ where two destructors can double-free the same pointer.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'infosys', 'accenture', 'cognizant', 'ltimindtree'],
  },
  {
    id: 'oop-garbage-collection',
    subject: 'oop',
    title: 'Garbage Collection & Memory Leaks',
    summary:
      'Garbage Collection (GC) automatically reclaims Heap memory occupied by objects that no active code can reach anymore. Even in GC languages like Java, C#, and Python, memory leaks still happen whenever dead objects remain accidentally referenced.',
    keyPoints: [
      'Automatic vs Manual Memory: Java, C#, Go, and Python run automatic Garbage Collectors. C++ gives manual control (`new`/`delete`) — modern C++ avoids leaks using RAII and smart pointers (`std::unique_ptr`, `std::shared_ptr`).',
      'How Tracing GC Works (Mark & Sweep): Starting from **GC Roots** (local variables on active thread stacks, `static` fields, JNI handles), the GC traces every reachable reference and MARKS live objects. Everything unmarked is unreachable garbage and gets swept/freed.',
      'Generational Hypothesis (JVM): Most objects die young (e.g., temporary strings/iterators inside a loop). Modern GCs split the Heap into **Young Generation** (Eden + Survivor — fast frequent Minor GC) and **Old/Tenured Generation** (long-lived objects — rarer Major GC).',
      'Circular References Trap: Simple reference counting (like Python’s primary mechanism) cannot free `A ↔ B` cycles where each holds count = 1. Tracing Mark-and-Sweep GCs (and Python’s cyclic collector) easily reclaim unreachable cycles.',
      'Memory Leaks in GC Languages: Holding references forever inside unbounded `static` lists/caches, unclosed DB/file streams, forgotten event listeners, or unremoved ThreadLocals keeps dead objects reachable so the GC can never free them!',
      'Dangling Pointer vs Memory Leak (C++): A **memory leak** happens when you lose the pointer before calling `delete` (memory stuck unusable). A **dangling pointer** happens when you keep using a pointer *after* calling `delete` (crash or corruption).',
    ],
    interviewQA: [
      {
        q: 'Can memory leaks still happen in Java or Python?',
        a: 'Yes! If you keep adding unused objects to a static map, global cache, or event listener list without removing them, the GC assumes they are still live.',
      },
      {
        q: 'Does calling `System.gc()` guarantee immediate collection in Java?',
        a: 'No — it is only a polite hint to the JVM. Modern JVMs decide themselves when collection runs.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'ltimindtree', 'infosys', 'cognizant'],
  },
  {
    id: 'oop-this-super-keywords',
    subject: 'oop',
    title: 'this vs super Keywords',
    summary:
      '`this` and `super` are contextual reference keywords used inside instance methods and constructors: `this` points to the current object instance itself, whereas `super` points to the immediate parent class portion of that object.',
    keyPoints: [
      'Disambiguating Shadowed Fields: Inside a constructor or setter, `this.name = name;` clearly assigns the parameter `name` into the object’s own field `name` instead of assigning the parameter to itself.',
      'Returning Current Instance (Method Chaining / Fluent API): Methods like Builder setters return `this` so callers can chain smoothly (`new Query().select("*").where("id = 1").build()`).',
      'Constructor Chaining with `this(...)`: Calls another overloaded constructor inside the SAME class to avoid duplicating initialization logic. In Java, `this(...)` or `super(...)` must be the very first statement inside a constructor.',
      'Initializing Parent with `super(...)`: Calls the parent class constructor so inherited fields are initialized before the child runs. If you omit it, Java automatically inserts a no-arg `super()` call.',
      'Calling Overridden Parent Logic with `super.method()`: When a child overrides a method to extend (not completely replace) parent behavior, `super.save()` invokes the parent implementation first.',
      'Why Static Methods Reject Both: `this` and `super` require a live object instance. Because `static` methods belong to the class itself and run without any object, referencing `this` or `super` inside them is a compile error.',
    ],
    interviewQA: [
      {
        q: 'Can you use `this` or `super` inside a `static` method?',
        a: 'No! Static methods belong to the class itself rather than an instance, so there is no current object for `this` or `super` to point to.',
      },
      {
        q: 'Can a single Java constructor call both `this(...)` and `super(...)`?',
        a: 'No — both must appear as the very first statement of a constructor, so only one can be placed there. (The chained constructor can itself call `super(...)`.)',
      },
    ],
    companies: ['tcs', 'infosys', 'wipro', 'accenture', 'cognizant', 'capgemini', 'hcl', 'techm', 'epam', 'hexaware', 'mphasis'],
  },
  {
    id: 'oop-static-dynamic-binding',
    subject: 'oop',
    title: 'Static vs Dynamic Binding, vtable & Object Slicing',
    summary:
      'Understanding how compilers and runtimes match a method call to actual machine code explains virtual functions, `vtable` overhead, virtual destructors, and object slicing bugs in C++ and Java.',
    keyPoints: [
      'Static (Early) Binding: The exact target function is fixed at **compile time** using the reference/pointer type. Used for method overloading, `private`, `static`, and `final` methods (Java), and non-virtual functions (C++). Slightly faster and eligible for compiler inlining.',
      'Dynamic (Late) Binding: The target function is picked at **runtime** based on the *actual object type* in memory. Powers method overriding and interface polymorphism so generic code works cleanly with future subclasses.',
      'How C++ Implements Dynamic Dispatch (`vtable` + `vptr`): For every class with at least one `virtual` function, the compiler builds a per-class **`vtable`** (lookup array of function pointers). Each object stores a hidden **`vptr`** pointing to its real class’s `vtable`. Calling `ptr->speak()` dereferences `vptr → vtable[slot]` and jumps straight to the right override.',
      'Why Base Destructors Must Be `virtual` (C++): If you write `Base* p = new Derived(); delete p;` without a `virtual ~Base()`, only `Base`’s destructor runs — leaking any memory/resources owned by `Derived`!',
      'Object Slicing Trap (C++): Passing or assigning a `Derived` object **by value** into a `Base` variable copies ONLY the `Base` portion, slicing off derived fields and overriding behavior. Always pass polymorphic types by reference (`const Base&`) or smart pointer.',
      'Java Static Hiding Note: If a child defines a `static` method with the same signature as a parent’s `static` method, it uses **static binding** — the reference type (not the runtime object) decides which version runs.',
    ],
    table: {
      title: 'Static vs Dynamic Binding',
      headers: ['Aspect', 'Static Binding', 'Dynamic Binding'],
      rows: [
        ['Resolved When', 'Compile time', 'Runtime'],
        ['Uses', 'Reference / variable type', 'Actual Heap object type'],
        ['Speed', 'Slightly faster (inlinable)', 'Tiny vtable pointer lookup'],
        ['Typical Examples', 'Overloading, static/private/final', 'Overriding, C++ virtual methods'],
      ],
    },
    interviewQA: [
      {
        q: 'Can a constructor be virtual in C++?',
        a: 'No — the hidden `vptr` is initialized *while* the constructor runs, so dynamic dispatch cannot pick a constructor before the object exists.',
      },
      {
        q: 'Does every object with virtual methods get its own vtable?',
        a: 'No! There is ONE `vtable` shared per class. Each object stores only one small hidden pointer (`vptr`) pointing to its class’s `vtable`.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'tcs', 'infosys', 'accenture', 'cognizant', 'hcl'],
  },
  {
    id: 'oop-coupling-cohesion',
    subject: 'oop',
    title: 'Coupling vs Cohesion & Clean Design (DRY, KISS, YAGNI)',
    summary:
      'Maintainable software systems balance two timeless structural metrics: **High Cohesion** (each class focuses tightly on one clear job) and **Low Coupling** (classes depend on minimal, stable interfaces instead of each other’s internals).',
    keyPoints: [
      'Cohesion (Focus Inside One Class — Aim HIGH): Measures how strongly a module’s methods belong together around a single purpose. High cohesion = `InvoiceCalculator` doing only tax/total math. Low cohesion = a giant "God Class" doing SQL, auth, HTML rendering, PDFs, and email alerts.',
      'Coupling (Dependencies Between Classes — Aim LOW): Measures how heavily one class relies on the internal details of another. High coupling means changing one database column forces edits in 15 unrelated files. Low coupling keeps changes isolated and safe.',
      'How to Lower Coupling: Talk through interfaces rather than concrete classes, hide private helpers/fields, avoid global mutable state, and pass dependencies cleanly via **Dependency Injection (DI)** instead of calling `new ConcreteService()` inside.',
      'DRY (Don’t Repeat Yourself): Every piece of business knowledge should have a single source of truth so bug fixes apply in one place instead of ten copy-pasted copies.',
      'KISS (Keep It Simple, Stupid): Prefer the clearest, shortest working design over clever tricks or unnecessary abstraction layers.',
      'YAGNI (You Aren’t Gonna Need It): Build only for real requirements you have today — avoid speculative plugin architectures that add complexity before anyone asks for them.',
    ],
    table: {
      title: 'Coupling vs Cohesion',
      headers: ['Metric', 'Goal', 'Bad Sign'],
      rows: [
        ['Cohesion', 'High (one focused responsibility)', 'God class doing DB + UI + email + auth'],
        ['Coupling', 'Low (depend on clean interfaces)', 'Editing 1 class breaks 10 unrelated classes'],
      ],
    },
    interviewQA: [
      {
        q: 'How does Dependency Injection reduce coupling?',
        a: 'A class receives an interface from outside (constructor/setter) instead of instantiating a concrete class itself, so real implementations and test mocks can be swapped cleanly.',
      },
    ],
    companies: ['epam', 'deloitte', 'accenture', 'ltimindtree', 'infosys', 'cognizant', 'zoho', 'persistent'],
  },
  {
    id: 'oop-design-patterns',
    subject: 'oop',
    title: 'Core Design Patterns (Singleton, Factory, Strategy, Observer)',
    summary:
      'Design patterns (from the classic Gang of Four book) are battle-tested blueprints for recurring OOP design problems. They give engineers a shared vocabulary and group into **Creational** (object building), **Structural** (composition/wiring), and **Behavioral** (runtime collaboration).',
    keyPoints: [
      'Singleton (Creational): Guarantees a class has only ONE shared instance with a global access point (config manager, logger, DB connection pool). Use a `private` constructor plus double-checked locking with `volatile` (or an `enum` in Java) for thread safety. Watch out: overusing Singleton introduces hidden global state that hurts unit testing.',
      'Factory Method / Abstract Factory (Creational): Centralizes object creation behind a method/class so callers ask for a `Notification` (`EMAIL`, `SMS`, `PUSH`) without scattering `new EmailNotification()` everywhere.',
      'Builder (Creational): Constructs complex objects with many optional fields step by step (`User.builder().name("Asha").role("Admin").build()`), avoiding unreadable 10-argument constructors.',
      'Adapter & Decorator (Structural): **Adapter** translates an incompatible interface into the one callers expect (like a USB-C to HDMI dongle). **Decorator** wraps an object dynamically to stack extra behaviors (like `BufferedInputStream` wrapping `FileInputStream` or Express/ASP.NET middleware).',
      'Strategy (Behavioral): Encapsulates interchangeable algorithms behind one common interface (`SortStrategy`, `DiscountStrategy`, `PaymentStrategy`) so behavior can be swapped dynamically at runtime without massive `if/else` chains.',
      'Observer (Behavioral): Maintains a list of subscribers and notifies all of them automatically whenever a subject’s state changes — powers UI event listeners, React/Angular signals, stock tickers, and Pub/Sub messaging.',
    ],
    codeSnippet: {
      label: 'Thread-Safe Singleton (Java)',
      code: `public class AppConfig {
    private static volatile AppConfig instance;
    private AppConfig() {}                  // private constructor

    public static AppConfig getInstance() {
        if (instance == null) {
            synchronized (AppConfig.class) {
                if (instance == null) instance = new AppConfig();
            }
        }
        return instance;
    }
}`,
    },
    table: {
      title: 'Must-Know GoF Patterns',
      headers: ['Pattern', 'Category', 'Real-World Example'],
      rows: [
        ['Singleton', 'Creational', 'Logger, DB connection pool, Config'],
        ['Factory Method', 'Creational', 'Payment / Notification creator'],
        ['Builder', 'Creational', 'HTTP request / DTO step-by-step builder'],
        ['Adapter', 'Structural', 'Legacy API wrapper / USB-C adapter'],
        ['Decorator', 'Structural', 'Java BufferedInputStream / middleware'],
        ['Observer', 'Behavioral', 'Event listeners, Angular signals, Pub/Sub'],
        ['Strategy', 'Behavioral', 'Switchable sort / payment methods'],
      ],
    },
    interviewQA: [
      {
        q: 'Strategy vs Factory pattern?',
        a: 'Factory decides WHICH object to create; Strategy swaps HOW an operation executes at runtime.',
      },
      {
        q: 'Why is `volatile` needed in Double-Checked Locking Singleton?',
        a: 'Without `volatile`, instruction reordering can expose a half-constructed object reference to another thread before its constructor finishes.',
      },
    ],
    companies: ['epam', 'zoho', 'persistent', 'deloitte', 'accenture', 'ltimindtree', 'infosys', 'cognizant'],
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

  // Extra SQL, OS, DBMS, Networks & OOP MCQs (56 → 80)
  {
    id: 'q-sql-10',
    subject: 'sql',
    question: 'Which SQL set operator combines results from two SELECT queries and removes duplicate rows?',
    options: ['UNION ALL', 'UNION', 'INTERSECT ALL', 'CROSS JOIN'],
    answerIndex: 1,
    explanation: 'UNION merges result sets and removes duplicate rows, whereas UNION ALL retains all duplicates.',
  },
  {
    id: 'q-sql-11',
    subject: 'sql',
    question: 'Which JOIN returns ALL rows from the left table and fills unmatched right-table columns with NULL?',
    options: ['INNER JOIN', 'RIGHT JOIN', 'LEFT JOIN', 'CROSS JOIN'],
    answerIndex: 2,
    explanation: 'LEFT JOIN (LEFT OUTER JOIN) preserves every row from the left table even when no matching row exists in the right table.',
  },
  {
    id: 'q-sql-12',
    subject: 'sql',
    question: 'What is a key advantage of a CTE (`WITH`) over a simple inline subquery?',
    options: [
      'A CTE can be referenced multiple times and supports recursion',
      'A subquery is always faster than a CTE',
      'CTEs cannot use JOINs or aggregations',
      'Subqueries can modify table schemas directly',
    ],
    answerIndex: 0,
    explanation: 'Common Table Expressions improve readability, allow reuse within the same query, and support recursive queries.',
  },
  {
    id: 'q-sql-13',
    subject: 'sql',
    question: 'What does `LAG(salary, 1) OVER (ORDER BY month)` return inside a window query?',
    options: [
      'The next row’s salary',
      'The previous row’s salary',
      'The running average salary',
      'The highest salary in the table',
    ],
    answerIndex: 1,
    explanation: 'LAG() looks backward at a previous row in the ordered partition, whereas LEAD() looks forward.',
  },
  {
    id: 'q-os-14',
    subject: 'os',
    question: 'In Banker’s Algorithm, how is the `Need` matrix computed for each process?',
    options: ['Allocation − Max', 'Max − Allocation', 'Available + Allocation', 'Max + Available'],
    answerIndex: 1,
    explanation: 'Need[i][j] = Max[i][j] − Allocation[i][j] represents how many more instances process i may still request.',
  },
  {
    id: 'q-os-15',
    subject: 'os',
    question: 'In the Producer-Consumer problem using semaphores, what stops a producer from writing into a full buffer?',
    options: [
      'The `full` semaphore initialized to N',
      'The `empty` semaphore initialized to N (buffer size)',
      'A binary mutex initialized to 0',
      'Round Robin time quantum',
    ],
    answerIndex: 1,
    explanation: 'The `empty` counting semaphore tracks free slots starting at N; producers call wait(empty) and block when it reaches 0.',
  },
  {
    id: 'q-os-16',
    subject: 'os',
    question: 'What is the fundamental difference between a Mutex and a Binary Semaphore?',
    options: [
      'Only a mutex enforces ownership — only the locking thread may unlock it',
      'A mutex works across separate computers over TCP',
      'A binary semaphore allows 10 threads into the critical section',
      'A mutex cannot block waiting threads',
    ],
    answerIndex: 0,
    explanation: 'A mutex enforces lock ownership (unlock must come from the locking thread), whereas any thread can signal a semaphore.',
  },
  {
    id: 'q-os-17',
    subject: 'os',
    question: 'Which locality principle states that after accessing a memory address, nearby addresses will likely be accessed soon?',
    options: ['Temporal Locality', 'Spatial Locality', 'Mutual Exclusion', 'Virtual Fragmentation'],
    answerIndex: 1,
    explanation: 'Spatial locality deals with neighboring memory addresses (e.g., arrays); temporal locality deals with reusing the same address.',
  },
  {
    id: 'q-os-18',
    subject: 'os',
    question: 'What occurs during Priority Inversion in an OS scheduler?',
    options: [
      'A low-priority process is permanently starved',
      'A high-priority task is indirectly blocked waiting on a lock held by a lower-priority task',
      'All processes receive equal Round Robin quantums',
      'CPU clock speed drops automatically',
    ],
    answerIndex: 1,
    explanation: 'Priority inversion occurs when a high-priority task waits for a resource held by a lower-priority task preempted by a medium-priority task.',
  },
  {
    id: 'q-dbms-11',
    subject: 'dbms',
    question: 'What does Write-Ahead Logging (WAL) require before flushing modified data pages to disk?',
    options: [
      'Drop all secondary indexes',
      'Write and flush the corresponding log record to stable storage first',
      'Switch to READ UNCOMMITTED mode',
      'Run a full table backup',
    ],
    answerIndex: 1,
    explanation: 'WAL ensures log records reach disk before dirty data pages so crash recovery can reliably REDO or UNDO changes.',
  },
  {
    id: 'q-dbms-12',
    subject: 'dbms',
    question: 'Which Armstrong’s axiom states that if `X → Y` and `Y → Z`, then `X → Z`?',
    options: ['Reflexivity', 'Augmentation', 'Transitivity', 'Decomposition'],
    answerIndex: 2,
    explanation: 'Transitivity chains functional dependencies so X → Y and Y → Z implies X → Z.',
  },
  {
    id: 'q-dbms-13',
    subject: 'dbms',
    question: 'How does horizontal partitioning (sharding) differ from vertical partitioning?',
    options: [
      'Sharding splits rows across nodes; vertical partitioning splits columns into separate tables',
      'Sharding splits columns; vertical partitioning splits rows',
      'Sharding only works in SQLite',
      'Vertical partitioning requires NoSQL databases',
    ],
    answerIndex: 0,
    explanation: 'Sharding distributes distinct rows across multiple servers, while vertical partitioning separates groups of columns.',
  },
  {
    id: 'q-dbms-14',
    subject: 'dbms',
    question: 'What is the default transaction isolation level in PostgreSQL?',
    options: ['READ UNCOMMITTED', 'READ COMMITTED', 'REPEATABLE READ', 'SERIALIZABLE'],
    answerIndex: 1,
    explanation: 'PostgreSQL defaults to READ COMMITTED, whereas MySQL InnoDB defaults to REPEATABLE READ.',
  },
  {
    id: 'q-dbms-15',
    subject: 'dbms',
    question: 'In Two-Phase Locking (2PL), what is allowed during the Shrinking Phase?',
    options: [
      'The transaction may only release locks and cannot acquire new ones',
      'The transaction acquires shared locks and upgrades them to exclusive',
      'The transaction rolls back all uncommitted writes',
      'The DBMS compacts table rows on disk',
    ],
    answerIndex: 0,
    explanation: '2PL separates lock acquisition (Growing phase) from lock release (Shrinking phase) to guarantee serializability.',
  },
  {
    id: 'q-net-15',
    subject: 'networks',
    question: 'Which transport protocol does HTTP/3 (QUIC) run on top of?',
    options: ['TCP', 'UDP', 'ICMP', 'ARP'],
    answerIndex: 1,
    explanation: 'HTTP/3 uses QUIC built on UDP to remove TCP head-of-line blocking and speed up handshakes.',
  },
  {
    id: 'q-net-16',
    subject: 'networks',
    question: 'Which HTTP status code does a server return when upgrading a connection to WebSocket?',
    options: ['101 Switching Protocols', '200 OK', '301 Moved Permanently', '426 Bad Gateway'],
    answerIndex: 0,
    explanation: 'A WebSocket connection begins with an HTTP handshake and upgrades using 101 Switching Protocols.',
  },
  {
    id: 'q-net-17',
    subject: 'networks',
    question: 'Why does HTTPS use asymmetric encryption in the TLS handshake and symmetric encryption afterward?',
    options: [
      'Symmetric encryption is much faster for bulk data, while asymmetric solves secure key exchange',
      'Asymmetric encryption cannot encrypt text',
      'AES only works on port 80',
      'TLS forbids certificates with AES',
    ],
    answerIndex: 0,
    explanation: 'Asymmetric crypto verifies the server and exchanges a session key, then fast symmetric AES encrypts the bulk traffic.',
  },
  {
    id: 'q-net-18',
    subject: 'networks',
    question: 'Which routing algorithm does OSPF use to compute shortest paths?',
    options: ['Bellman-Ford (Distance Vector)', 'Dijkstra’s Algorithm (Link State)', 'Round Robin', 'Binary Search'],
    answerIndex: 1,
    explanation: 'OSPF is a Link-State protocol that builds a topology graph and runs Dijkstra’s shortest-path algorithm; RIP uses Bellman-Ford.',
  },
  {
    id: 'q-net-19',
    subject: 'networks',
    question: 'What is the 4-step message sequence used by DHCP to lease an IP address dynamically?',
    options: [
      'SYN → SYN-ACK → ACK → FIN',
      'Discover → Offer → Request → Acknowledge (DORA)',
      'GET → POST → PUT → DELETE',
      'Root → TLD → Authoritative → Cache',
    ],
    answerIndex: 1,
    explanation: 'DHCP assigns IP settings automatically using the DORA sequence: Discover, Offer, Request, Acknowledge.',
  },
  {
    id: 'q-oop-11',
    subject: 'oop',
    question: 'In C++, how is dynamic dispatch for `virtual` functions typically implemented under the hood?',
    options: [
      'Using a vtable (virtual function table) and a hidden vptr per object',
      'By recompiling the class on every method call',
      'By storing methods on the CPU stack frame',
      'Using copy constructors automatically',
    ],
    answerIndex: 0,
    explanation: 'Each polymorphic class has a vtable of function pointers, and each instance carries a vptr pointing to its class’s vtable.',
  },
  {
    id: 'q-oop-12',
    subject: 'oop',
    question: 'Why should a C++ base class declare a `virtual` destructor when deleted via a base pointer?',
    options: [
      'To allow multiple inheritance',
      'To ensure the derived class destructor runs and prevents resource/memory leaks',
      'To make the class immutable',
      'To bypass access modifiers',
    ],
    answerIndex: 1,
    explanation: 'Without a virtual destructor, `delete basePtr` invokes only the base destructor, leaking derived resources.',
  },
  {
    id: 'q-oop-13',
    subject: 'oop',
    question: 'Which design balance is best for maintainable OOP systems?',
    options: [
      'High coupling and low cohesion',
      'Low coupling and high cohesion',
      'High coupling and high cohesion',
      'Low coupling and low cohesion',
    ],
    answerIndex: 1,
    explanation: 'High cohesion keeps each module focused on one clear job, while low coupling minimizes dependencies across modules.',
  },
  {
    id: 'q-oop-14',
    subject: 'oop',
    question: 'Which design pattern notifies all dependent subscribers automatically whenever a subject’s state changes?',
    options: ['Factory Method', 'Singleton', 'Observer', 'Adapter'],
    answerIndex: 2,
    explanation: 'The Observer pattern models a one-to-many pub/sub relationship so dependents react automatically to state updates.',
  },
  {
    id: 'q-oop-15',
    subject: 'oop',
    question: 'What is "object slicing" in C++?',
    options: [
      'Splitting a large class across two header files',
      'Assigning a derived object to a base object by value, losing derived members and overridden behavior',
      'Deleting half of an array on the Heap',
      'Converting a public field to private',
    ],
    answerIndex: 1,
    explanation: 'Copying a derived object into a base-type value chops off derived attributes and vptr; use pointers or references instead.',
  },
];
