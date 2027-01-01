export type DeviceArt =
  | 'laptop'
  | 'switch'
  | 'router'
  | 'server'
  | 'terminal'
  | 'lock'
  | 'ram'
  | 'wal'
  | 'disk'
  | 'blueprint'
  | 'heap'
  | 'vtable'
  | 'cpu'
  | 'program'
  | 'folder'
  | 'inode'
  | 'table'
  | 'btree'
  | 'key'
  | 'shield'
  | 'dns'
  | 'globe'
  | 'boot'
  | 'raid'
  | 'pipe'
  | 'stack'
  | 'gc'
  | 'alert'
  | 'copy'
  | 'cloud'
  | 'lb'
  | 'vpn'
  | 'clock'
  | 'chart'
  | 'fork'
  | 'deadlock'
  | 'cache';

export interface WrapChip {
  label: string;
  tone: 'green' | 'blue' | 'purple' | 'amber' | 'cyan';
}

export interface CsNodeSpec {
  art: DeviceArt;
  title: string;
  sub: string;
}

export interface CsVisualPreset {
  heading: string;
  wrapHeading: string;
  nodes: CsNodeSpec[];
  pills: string[];
  chips: WrapChip[];
}

/**
 * Hand-crafted, concept-specific visual presets for ALL 68 CS Core concepts
 * (19 OS + 15 DBMS + 19 Networks + 15 OOP) — zero generic repeated visuals!
 */
export const CS_VISUAL_PRESETS: Record<string, CsVisualPreset> = {
  /* ==================== OPERATING SYSTEMS (19) ==================== */
  'os-process-thread': {
    heading: 'Process vs Thread & Context Switching',
    wrapHeading: 'What gets swapped inside memory now',
    nodes: [
      { art: 'program', title: 'Process A', sub: 'Own Address Space' },
      { art: 'ram', title: 'Shared Heap', sub: 'Threads share RAM' },
      { art: 'stack', title: 'Thread Stacks', sub: 'Private regs + PC' },
      { art: 'cpu', title: 'CPU Context', sub: 'PCB / TCB Swap' },
    ],
    pills: ['PID #101', 'Heap ptr', 'Stack SP', 'Switch!'],
    chips: [
      { label: 'Own Memory Map', tone: 'blue' },
      { label: 'Shared Heap/Code', tone: 'cyan' },
      { label: 'Private Stack', tone: 'purple' },
      { label: 'Registers Saved ✓', tone: 'green' },
    ],
  },
  'os-deadlock': {
    heading: 'Deadlock — 4 Coffman Conditions',
    wrapHeading: 'Active deadlock conditions holding right now',
    nodes: [
      { art: 'lock', title: 'Mutual Exclusion', sub: 'Only 1 holds lock' },
      { art: 'deadlock', title: 'Hold & Wait', sub: 'P1 waits for R2' },
      { art: 'alert', title: 'No Preemption', sub: 'Cannot force free' },
      { art: 'vtable', title: 'Circular Wait', sub: 'P1 → P2 → P1' },
    ],
    pills: ['Locked R1', 'Wait R2', 'Blocked!', 'Cycle!'],
    chips: [
      { label: 'Mutual Exclusion', tone: 'amber' },
      { label: 'Hold & Wait', tone: 'blue' },
      { label: 'No Preemption', tone: 'purple' },
      { label: 'Circular Wait = DEADLOCK', tone: 'cyan' },
    ],
  },
  'os-memory-management': {
    heading: 'Paging, Virtual Memory & TLB Lookup',
    wrapHeading: 'How a virtual address becomes physical RAM',
    nodes: [
      { art: 'cpu', title: 'Virtual Address', sub: 'Page # + Offset' },
      { art: 'cache', title: 'TLB Cache', sub: 'Fast lookup (ns)' },
      { art: 'table', title: 'Page Table', sub: 'VPN → Frame #' },
      { art: 'ram', title: 'Physical RAM', sub: 'Frame + Offset' },
    ],
    pills: ['VPN: 0x04', 'TLB Hit?', 'Frame #12', 'Byte Read'],
    chips: [
      { label: 'Virtual Page #4', tone: 'blue' },
      { label: 'TLB Check', tone: 'amber' },
      { label: 'Frame #12', tone: 'purple' },
      { label: 'Physical Addr ✓', tone: 'green' },
    ],
  },
  'os-synchronization': {
    heading: 'Mutex vs Semaphore — Protecting Critical Section',
    wrapHeading: 'Lock state protecting shared data',
    nodes: [
      { art: 'program', title: 'Thread 1', sub: 'Requests lock' },
      { art: 'lock', title: 'Mutex / Sem', sub: 'count = 1 → 0' },
      { art: 'ram', title: 'Critical Section', sub: 'Shared variable' },
      { art: 'shield', title: 'Release', sub: 'Wake waiter' },
    ],
    pills: ['wait()', 'Acquired', 'balance++', 'signal()'],
    chips: [
      { label: 'Request Lock', tone: 'blue' },
      { label: 'Mutex Held (0)', tone: 'amber' },
      { label: 'Safe Update', tone: 'cyan' },
      { label: 'Unlocked (1) ✓', tone: 'green' },
    ],
  },
  'os-memory-layout': {
    heading: 'Process Memory Layout (Stack vs Heap)',
    wrapHeading: 'Segments inside a running program',
    nodes: [
      { art: 'blueprint', title: 'Text / Code', sub: 'Read-only instr.' },
      { art: 'table', title: 'Data / BSS', sub: 'Globals & static' },
      { art: 'heap', title: 'Heap ↑', sub: 'new / malloc()' },
      { art: 'stack', title: 'Stack ↓', sub: 'Calls & locals' },
    ],
    pills: ['Code RO', 'Globals', 'Heap Obj', 'Frame'],
    chips: [
      { label: 'Text (Fixed)', tone: 'blue' },
      { label: 'Data / BSS', tone: 'cyan' },
      { label: 'Heap Grows ↑', tone: 'purple' },
      { label: 'Stack Grows ↓', tone: 'amber' },
    ],
  },
  'os-system-calls': {
    heading: 'User Mode → Kernel Mode System Call',
    wrapHeading: 'Privilege transition during a syscall',
    nodes: [
      { art: 'program', title: 'User App', sub: 'Ring 3 (limited)' },
      { art: 'alert', title: 'Trap / INT', sub: 'Switch to Ring 0' },
      { art: 'cpu', title: 'OS Kernel', sub: 'Validate & run' },
      { art: 'disk', title: 'Hardware I/O', sub: 'Return result' },
    ],
    pills: ['read()', 'TRAP!', 'Kernel fn', 'Return'],
    chips: [
      { label: 'User Mode (Ring 3)', tone: 'blue' },
      { label: 'Software Interrupt', tone: 'amber' },
      { label: 'Kernel Mode (Ring 0)', tone: 'purple' },
      { label: 'Result Returned ✓', tone: 'green' },
    ],
  },
  'os-fork-zombie-orphan': {
    heading: 'Process States, fork(), Zombie & Orphan',
    wrapHeading: 'Parent & child lifecycle right now',
    nodes: [
      { art: 'fork', title: 'fork() Clone', sub: 'Returns 0 / PID' },
      { art: 'program', title: 'Child Runs', sub: 'Own PID copy' },
      { art: 'alert', title: 'Exit / Wait', sub: 'Zombie if unwaited' },
      { art: 'shield', title: 'PID 1 Reaps', sub: 'Orphan adopted' },
    ],
    pills: ['fork()', 'Child PID', 'exit(0)', 'wait()'],
    chips: [
      { label: 'Parent + Child', tone: 'blue' },
      { label: 'Child Running', tone: 'cyan' },
      { label: 'Zombie Entry', tone: 'amber' },
      { label: 'Reaped Clean ✓', tone: 'green' },
    ],
  },
  'os-fragmentation': {
    heading: 'Internal vs External Fragmentation in RAM',
    wrapHeading: 'How RAM space gets wasted right now',
    nodes: [
      { art: 'ram', title: 'Fixed Block', sub: 'Internal waste' },
      { art: 'program', title: 'Free Gaps', sub: 'Scattered holes' },
      { art: 'alert', title: 'Alloc Fails!', sub: 'No contiguous slot' },
      { art: 'cache', title: 'Compaction', sub: 'Paging fixes both' },
    ],
    pills: ['3 KB left', '2 MB gap', 'Too small', 'Defrag!'],
    chips: [
      { label: 'Block > Need (Internal)', tone: 'amber' },
      { label: 'Split Gaps (External)', tone: 'purple' },
      { label: 'Contiguous Fail', tone: 'blue' },
      { label: 'Paging Solves ✓', tone: 'green' },
    ],
  },
  'os-page-replacement': {
    heading: 'Page Replacement, Thrashing & LRU',
    wrapHeading: 'RAM frame eviction trace',
    nodes: [
      { art: 'alert', title: 'Page Fault', sub: 'Not in RAM' },
      { art: 'ram', title: 'Frames Full', sub: 'Pick victim page' },
      { art: 'clock', title: 'FIFO / LRU', sub: 'Evict oldest/least' },
      { art: 'disk', title: 'Swap In Page', sub: 'Update Page Table' },
    ],
    pills: ['MISS!', 'Full RAM', 'Evict P2', 'Loaded P5'],
    chips: [
      { label: 'Page Fault Trap', tone: 'amber' },
      { label: 'Victim Selected', tone: 'purple' },
      { label: 'Disk Swap-In', tone: 'blue' },
      { label: 'Frame Updated ✓', tone: 'green' },
    ],
  },
  'os-disk-scheduling': {
    heading: 'Disk Arm Movement & Seek Time Optimization',
    wrapHeading: 'Disk read/write head trace',
    nodes: [
      { art: 'table', title: 'I/O Queue', sub: 'Tracks: 98,183,37' },
      { art: 'clock', title: 'FCFS / SSTF', sub: 'Order requests' },
      { art: 'disk', title: 'SCAN Elevator', sub: 'Sweep 1 direction' },
      { art: 'chart', title: 'Total Seek', sub: 'Lower ms = faster' },
    ],
    pills: ['Track 53', 'Nearest', 'Sweep →', 'Done ✓'],
    chips: [
      { label: 'Head at Track 53', tone: 'blue' },
      { label: 'Next Cylinder', tone: 'amber' },
      { label: 'Elevator Sweep', tone: 'cyan' },
      { label: 'Seek Minimized ✓', tone: 'green' },
    ],
  },
  'os-ipc': {
    heading: 'Inter-Process Communication (IPC)',
    wrapHeading: 'How two processes exchange data',
    nodes: [
      { art: 'program', title: 'Process A', sub: 'Sender PID' },
      { art: 'pipe', title: 'Pipe / Queue', sub: 'Kernel buffer' },
      { art: 'ram', title: 'Shared Memory', sub: 'Zero-copy fastest' },
      { art: 'server', title: 'Process B', sub: 'Receiver / Socket' },
    ],
    pills: ['write()', 'FIFO pipe', 'SHM Map', 'read()'],
    chips: [
      { label: 'Msg Produced', tone: 'blue' },
      { label: 'Kernel Channel', tone: 'amber' },
      { label: 'Shared RAM Page', tone: 'purple' },
      { label: 'Received ✓', tone: 'green' },
    ],
  },
  'os-booting-process': {
    heading: 'Booting Process: Power On → OS Desktop',
    wrapHeading: 'Active boot stage right now',
    nodes: [
      { art: 'boot', title: 'Power / BIOS', sub: 'UEFI firmware' },
      { art: 'shield', title: 'POST Check', sub: 'RAM, CPU, Disk' },
      { art: 'disk', title: 'Bootloader', sub: 'GRUB / WinBoot' },
      { art: 'program', title: 'OS Kernel', sub: 'Init PID 1 starts' },
    ],
    pills: ['PWR ON', 'POST OK', 'Load OS', 'Desktop!'],
    chips: [
      { label: 'UEFI Firmware', tone: 'amber' },
      { label: 'Hardware POST ✓', tone: 'cyan' },
      { label: 'Bootloader Loads', tone: 'purple' },
      { label: 'Kernel Running ✓', tone: 'green' },
    ],
  },
  'os-raid-levels': {
    heading: 'RAID Disk Arrays (0, 1, 5, 10)',
    wrapHeading: 'How data blocks are striped or mirrored',
    nodes: [
      { art: 'raid', title: 'RAID 0', sub: 'Stripe (fast, 0 backup)' },
      { art: 'copy', title: 'RAID 1', sub: 'Mirror (100% copy)' },
      { art: 'disk', title: 'RAID 5', sub: 'Stripe + Parity' },
      { art: 'shield', title: 'RAID 10', sub: 'Mirror + Stripe' },
    ],
    pills: ['A1 | A2', 'A1 = A1', 'A1+P', 'Fast+Safe'],
    chips: [
      { label: 'Striped Blocks', tone: 'blue' },
      { label: 'Mirrored Copy', tone: 'cyan' },
      { label: 'Parity Recovery', tone: 'amber' },
      { label: 'Fault Tolerant ✓', tone: 'green' },
    ],
  },
  'os-file-systems': {
    heading: 'How File Systems & Inodes Locate a File',
    wrapHeading: 'What the file lookup looks like now',
    nodes: [
      { art: 'folder', title: '/docs/notes.txt', sub: 'Directory entry' },
      { art: 'inode', title: 'Inode #4821', sub: 'Owner, perms, size' },
      { art: 'table', title: 'Block Pointers', sub: 'Direct & indirect' },
      { art: 'disk', title: 'Disk Blocks', sub: 'ext4 / NTFS / APFS' },
    ],
    pills: ['path →', 'inode #', 'ptr[]', '4 KB data'],
    chips: [
      { label: 'Path: /docs/notes.txt', tone: 'blue' },
      { label: 'Inode #4821 (rw-r--r--)', tone: 'amber' },
      { label: 'Direct Ptr → Block 94', tone: 'purple' },
      { label: 'File Bytes Read ✓', tone: 'green' },
    ],
  },
  'os-real-time-os': {
    heading: 'Batch, Time-Sharing & Real-Time OS (RTOS)',
    wrapHeading: 'Response guarantee right now',
    nodes: [
      { art: 'table', title: 'Batch OS', sub: 'Queued offline jobs' },
      { art: 'clock', title: 'Time-Sharing', sub: 'Fair slices (Linux)' },
      { art: 'alert', title: 'Soft RTOS', sub: 'Video / Audio ok' },
      { art: 'shield', title: 'Hard RTOS', sub: 'Strict ms deadline' },
    ],
    pills: ['Job Batch', 'Slice ms', 'Deadline', 'On-Time!'],
    chips: [
      { label: 'Batch Throughput', tone: 'blue' },
      { label: 'Interactive UX', tone: 'cyan' },
      { label: 'Soft Deadline', tone: 'amber' },
      { label: 'Hard Guarantee ✓', tone: 'green' },
    ],
  },
  'os-bankers-algorithm': {
    heading: 'Banker’s Algorithm & Safe State Check',
    wrapHeading: 'Resource safety check trace',
    nodes: [
      { art: 'table', title: 'Need Matrix', sub: 'Max − Allocated' },
      { art: 'lock', title: 'Available', sub: 'Free pool check' },
      { art: 'chart', title: 'Safe Sequence', sub: 'P1 → P3 → P2' },
      { art: 'shield', title: 'Grant / Deny', sub: 'Avoid deadlock' },
    ],
    pills: ['Need ≤ Av', 'Simulate', 'Safe Seq!', 'Approved'],
    chips: [
      { label: 'Need = Max − Alloc', tone: 'blue' },
      { label: 'Check Available', tone: 'amber' },
      { label: 'Safe Sequence Found', tone: 'cyan' },
      { label: 'Deadlock Avoided ✓', tone: 'green' },
    ],
  },
  'os-classic-sync-problems': {
    heading: 'Producer-Consumer, Readers-Writers & Monitors',
    wrapHeading: 'Buffer & lock coordination state',
    nodes: [
      { art: 'program', title: 'Producer', sub: 'Wait(empty)' },
      { art: 'ram', title: 'Bounded Buffer', sub: 'Shared slots' },
      { art: 'lock', title: 'Monitor / Lock', sub: 'No race condition' },
      { art: 'server', title: 'Consumer', sub: 'Signal(empty)' },
    ],
    pills: ['Produce', 'Slot[2]', 'Mutex', 'Consume'],
    chips: [
      { label: 'Wait(empty)', tone: 'blue' },
      { label: 'Buffer Slot Filled', tone: 'cyan' },
      { label: 'Lock Held', tone: 'amber' },
      { label: 'Signal(full) ✓', tone: 'green' },
    ],
  },
  'os-cache-memory-hierarchy': {
    heading: 'CPU Cache Hierarchy (Registers → L1/L2/L3 → RAM → SSD)',
    wrapHeading: 'Memory lookup speed tier',
    nodes: [
      { art: 'cpu', title: 'L1 / L2 Cache', sub: '1–4 ns (SRAM)' },
      { art: 'cache', title: 'L3 Shared', sub: '~12 ns (Multi-core)' },
      { art: 'ram', title: 'Main RAM', sub: '~80 ns (DRAM)' },
      { art: 'disk', title: 'NVMe / SSD', sub: 'μs–ms (Storage)' },
    ],
    pills: ['1 ns Hit!', 'L3 Check', 'DRAM 80ns', 'Disk I/O'],
    chips: [
      { label: 'L1 Hot (~1 ns)', tone: 'green' },
      { label: 'L3 Shared (~12 ns)', tone: 'cyan' },
      { label: 'RAM Miss (~80 ns)', tone: 'amber' },
      { label: 'Disk Fetch (Slow)', tone: 'purple' },
    ],
  },

  /* ==================== DBMS (15) ==================== */
  'dbms-acid': {
    heading: 'ACID Bank Transfer — Step by Step',
    wrapHeading: 'Transaction durability state right now',
    nodes: [
      { art: 'terminal', title: 'SQL Client', sub: 'BEGIN TRANSFER' },
      { art: 'lock', title: 'Lock Manager', sub: 'Isolate accounts' },
      { art: 'ram', title: 'Buffer Pool', sub: 'Debit + Credit' },
      { art: 'wal', title: 'WAL Log', sub: 'Crash-safe write' },
      { art: 'disk', title: 'Disk Storage', sub: 'COMMIT ✓' },
    ],
    pills: ['BEGIN TX', 'Row Lock', '₹ −500 / +500', 'WAL Fsync', 'COMMIT'],
    chips: [
      { label: 'Atomicity (All/None)', tone: 'blue' },
      { label: 'Consistency Rules', tone: 'cyan' },
      { label: 'Isolation Locks', tone: 'amber' },
      { label: 'WAL Logged', tone: 'purple' },
      { label: 'Durable Commit ✓', tone: 'green' },
    ],
  },
  'dbms-vs-rdbms': {
    heading: 'File DBMS vs Relational RDBMS Tables',
    wrapHeading: 'SQL sub-language layer active now',
    nodes: [
      { art: 'folder', title: 'Flat Files', sub: 'Redundant, no joins' },
      { art: 'table', title: 'RDBMS Tables', sub: 'PK / FK relations' },
      { art: 'key', title: 'Constraints', sub: 'UNIQUE, NOT NULL' },
      { art: 'terminal', title: 'SQL Engine', sub: 'DDL / DML / DCL' },
    ],
    pills: ['Raw File', 'Tables', 'PK → FK', 'SQL Query'],
    chips: [
      { label: 'DDL (CREATE/ALTER)', tone: 'blue' },
      { label: 'DML (SELECT/UPDATE)', tone: 'green' },
      { label: 'DCL (GRANT/REVOKE)', tone: 'amber' },
      { label: 'TCL (COMMIT/ROLLBACK)', tone: 'purple' },
    ],
  },
  'dbms-keys': {
    heading: 'How Primary, Candidate & Foreign Keys Link Tables',
    wrapHeading: 'Active key constraint right now',
    nodes: [
      { art: 'table', title: 'Super Key', sub: 'Any unique combo' },
      { art: 'key', title: 'Candidate Key', sub: 'Minimal unique' },
      { art: 'shield', title: 'Primary Key', sub: 'Chosen unique+NN' },
      { art: 'vtable', title: 'Foreign Key', sub: 'Links child → parent' },
    ],
    pills: ['{id, email}', 'email / id', 'PK = emp_id', 'FK → dept_id'],
    chips: [
      { label: 'Super Key', tone: 'blue' },
      { label: 'Minimal Candidate', tone: 'cyan' },
      { label: 'PRIMARY KEY (No NULL)', tone: 'amber' },
      { label: 'FK Referential Link ✓', tone: 'green' },
    ],
  },
  'dbms-normalization': {
    heading: 'Database Normalization (1NF → 2NF → 3NF → BCNF)',
    wrapHeading: 'Anomalies removed at this normal form',
    nodes: [
      { art: 'table', title: '1NF', sub: 'Atomic cell values' },
      { art: 'fork', title: '2NF', sub: 'No partial dep.' },
      { art: 'key', title: '3NF', sub: 'No transitive dep.' },
      { art: 'shield', title: 'BCNF', sub: 'Det. = super key' },
    ],
    pills: ['Split List', 'Full PK', 'No A→B→C', 'Clean!'],
    chips: [
      { label: '1NF: Atomic Values', tone: 'blue' },
      { label: '2NF: Full Key Dep.', tone: 'cyan' },
      { label: '3NF: No Transitive', tone: 'amber' },
      { label: 'BCNF Zero Redundancy ✓', tone: 'green' },
    ],
  },
  'dbms-concurrency': {
    heading: 'Concurrency Anomalies & Isolation Levels',
    wrapHeading: 'Concurrent transactions executing now',
    nodes: [
      { art: 'alert', title: 'Dirty Read', sub: 'Reads uncommitted' },
      { art: 'clock', title: 'Non-Repeatable', sub: 'Row changed mid-TX' },
      { art: 'table', title: 'Phantom Read', sub: 'New rows appear' },
      { art: 'lock', title: 'Serializable', sub: 'Blocks all 3 ✓' },
    ],
    pills: ['Uncommit!', 'Row Diff', '+1 Row!', 'Isolated'],
    chips: [
      { label: 'READ COMMITTED', tone: 'blue' },
      { label: 'REPEATABLE READ', tone: 'cyan' },
      { label: 'SERIALIZABLE', tone: 'amber' },
      { label: 'Zero Anomalies ✓', tone: 'green' },
    ],
  },
  'dbms-indexing': {
    heading: 'How a B+ Tree Index Finds a Row in O(log n)',
    wrapHeading: 'Index search path right now',
    nodes: [
      { art: 'terminal', title: 'WHERE id = 42', sub: 'Query arrives' },
      { art: 'btree', title: 'B+ Root Node', sub: 'Compare key ranges' },
      { art: 'table', title: 'Leaf Page Link', sub: 'Sorted pointers' },
      { art: 'disk', title: 'Exact Row #42', sub: '3 reads vs 1M scan' },
    ],
    pills: ['id = 42', 'Key ≤ 50', 'Leaf Ptr', 'Found!'],
    chips: [
      { label: 'Query: id = 42', tone: 'blue' },
      { label: 'Root Branch → Left', tone: 'amber' },
      { label: 'Leaf Pointer Read', tone: 'purple' },
      { label: 'O(log n) Seek ✓', tone: 'green' },
    ],
  },
  'dbms-architecture': {
    heading: '3-Schema Architecture & Data Independence',
    wrapHeading: 'Schema abstraction layer right now',
    nodes: [
      { art: 'laptop', title: 'External View', sub: 'User-specific SQL' },
      { art: 'table', title: 'Conceptual', sub: 'Logical tables/ER' },
      { art: 'disk', title: 'Internal Schema', sub: 'Physical files/B+' },
      { art: 'shield', title: 'Independence', sub: 'Isolate changes' },
    ],
    pills: ['VIEW', 'Tables', 'Pages', 'Safe!'],
    chips: [
      { label: 'External (User View)', tone: 'blue' },
      { label: 'Conceptual (Logical)', tone: 'cyan' },
      { label: 'Internal (Physical)', tone: 'amber' },
      { label: 'Data Independence ✓', tone: 'green' },
    ],
  },
  'dbms-er-cardinality': {
    heading: 'ER Model, Relationships & Cardinality',
    wrapHeading: 'Entity-relationship mapping right now',
    nodes: [
      { art: 'table', title: 'Strong Entity', sub: 'Has Primary Key' },
      { art: 'fork', title: '1:1 / 1:N / M:N', sub: 'Cardinality ratio' },
      { art: 'key', title: 'Junction Table', sub: 'Resolves M:N' },
      { art: 'shield', title: 'Weak Entity', sub: 'Depends on owner' },
    ],
    pills: ['Student', '1 : N', 'Enroll[]', 'Owner FK'],
    chips: [
      { label: 'Strong Entity', tone: 'blue' },
      { label: 'Cardinality Ratio', tone: 'cyan' },
      { label: 'Bridge Table (M:N)', tone: 'amber' },
      { label: 'Schema Complete ✓', tone: 'green' },
    ],
  },
  'dbms-locking-2pl': {
    heading: 'Two-Phase Locking (Growing → Shrinking)',
    wrapHeading: 'Lock phase active in this transaction',
    nodes: [
      { art: 'lock', title: 'Shared Lock (S)', sub: 'Multiple readers' },
      { art: 'shield', title: 'Exclusive (X)', sub: 'Single writer' },
      { art: 'chart', title: 'Growing Phase', sub: 'Acquire locks only' },
      { art: 'disk', title: 'Shrinking Phase', sub: 'Release locks only' },
    ],
    pills: ['S-Lock', 'X-Lock', 'Lock Only', 'Release'],
    chips: [
      { label: 'S-Lock (Read OK)', tone: 'cyan' },
      { label: 'X-Lock (Exclusive)', tone: 'amber' },
      { label: 'Growing ↑', tone: 'blue' },
      { label: 'Shrinking ↓ (Serial)', tone: 'green' },
    ],
  },
  'dbms-query-execution': {
    heading: 'SQL Logical Execution Order & Optimizer',
    wrapHeading: 'Clause execution pipeline right now',
    nodes: [
      { art: 'table', title: 'FROM / JOIN', sub: 'Load & merge rows' },
      { art: 'lock', title: 'WHERE / GROUP', sub: 'Filter & bucket' },
      { art: 'btree', title: 'SELECT / HAVING', sub: 'Project columns' },
      { art: 'chart', title: 'ORDER / LIMIT', sub: 'Sort & slice final' },
    ],
    pills: ['FROM', 'WHERE', 'SELECT', 'ORDER BY'],
    chips: [
      { label: '1. FROM / JOIN', tone: 'blue' },
      { label: '2. WHERE / GROUP', tone: 'amber' },
      { label: '3. SELECT / HAVING', tone: 'purple' },
      { label: '4. ORDER / LIMIT ✓', tone: 'green' },
    ],
  },
  'dbms-oltp-olap': {
    heading: 'OLTP (Live App DB) vs OLAP (Analytics Warehouse)',
    wrapHeading: 'Workload pattern active right now',
    nodes: [
      { art: 'terminal', title: 'OLTP Queries', sub: 'Fast small writes' },
      { art: 'table', title: 'Normalized DB', sub: '3NF live tables' },
      { art: 'pipe', title: 'ETL Pipeline', sub: 'Copy & transform' },
      { art: 'chart', title: 'OLAP Warehouse', sub: 'Heavy SUM/AVG BI' },
    ],
    pills: ['INSERT 1ms', '3NF DB', 'ETL Sync', 'BI Report'],
    chips: [
      { label: 'OLTP (Row-store)', tone: 'blue' },
      { label: 'High Concurrency', tone: 'cyan' },
      { label: 'ETL Transform', tone: 'amber' },
      { label: 'OLAP (Columnar) ✓', tone: 'green' },
    ],
  },
  'dbms-sql-nosql': {
    heading: 'SQL (Relational) vs NoSQL & CAP Theorem',
    wrapHeading: 'Trade-off selected right now',
    nodes: [
      { art: 'table', title: 'SQL RDBMS', sub: 'Fixed schema, ACID' },
      { art: 'heap', title: 'NoSQL Docs/KV', sub: 'Flexible JSON scale' },
      { art: 'alert', title: 'Partition (P)', sub: 'Network split hits' },
      { art: 'shield', title: 'Pick C or A', sub: 'CP vs AP system' },
    ],
    pills: ['Tables', '{ JSON }', 'Net Split', 'CP / AP'],
    chips: [
      { label: 'SQL (ACID Schema)', tone: 'blue' },
      { label: 'NoSQL (Horizontal)', tone: 'purple' },
      { label: 'Partition (CAP)', tone: 'amber' },
      { label: 'Consistency vs Avail.', tone: 'green' },
    ],
  },
  'dbms-functional-dependency': {
    heading: 'Functional Dependencies & Attribute Closure (X⁺)',
    wrapHeading: 'Closure computation right now',
    nodes: [
      { art: 'key', title: 'Given FDs', sub: 'A → B, B → C' },
      { art: 'vtable', title: 'Start X⁺', sub: 'Seed { A }' },
      { art: 'chart', title: 'Expand Rules', sub: '{ A, B, C }' },
      { art: 'shield', title: 'Verify Key', sub: 'Covers all cols ✓' },
    ],
    pills: ['A → B', 'X⁺ = {A}', 'Add B,C', 'Is Key!'],
    chips: [
      { label: 'Start: { A }', tone: 'blue' },
      { label: 'Apply A→B: {A,B}', tone: 'cyan' },
      { label: 'Apply B→C: {A,B,C}', tone: 'amber' },
      { label: 'Candidate Key ✓', tone: 'green' },
    ],
  },
  'dbms-recovery-wal': {
    heading: 'Crash Recovery, Write-Ahead Log & Checkpoints',
    wrapHeading: 'Crash recovery action right now',
    nodes: [
      { art: 'wal', title: 'WAL First', sub: 'Log before data' },
      { art: 'alert', title: 'Power Crash!', sub: 'RAM wiped clean' },
      { art: 'copy', title: 'REDO Committed', sub: 'Replay saved TX' },
      { art: 'disk', title: 'UNDO Partial', sub: 'Rollback uncommitted' },
    ],
    pills: ['Log Disk', 'CRASH!', 'REDO ✓', 'UNDO ↺'],
    chips: [
      { label: 'WAL Written First', tone: 'purple' },
      { label: 'Power Loss Recovery', tone: 'amber' },
      { label: 'REDO Committed', tone: 'green' },
      { label: 'UNDO Uncommitted', tone: 'blue' },
    ],
  },
  'dbms-sharding-replication': {
    heading: 'Partitioning, Sharding & Read Replication',
    wrapHeading: 'Scaling topology active right now',
    nodes: [
      { art: 'lb', title: 'DB Router', sub: 'Shard key hash' },
      { art: 'server', title: 'Primary Write', sub: 'Accepts INSERT/UPD' },
      { art: 'copy', title: 'Read Replicas', sub: 'Offload SELECTs' },
      { art: 'disk', title: 'Shards 1..N', sub: 'Split rows by range' },
    ],
    pills: ['hash(id)', 'Write #1', 'Sync Read', 'Shard 2'],
    chips: [
      { label: 'Primary Writer', tone: 'amber' },
      { label: 'Read Replica Sync', tone: 'cyan' },
      { label: 'Horizontal Shards', tone: 'purple' },
      { label: 'Scales Millions ✓', tone: 'green' },
    ],
  },

  /* ==================== COMPUTER NETWORKS (19) ==================== */
  'net-osi-model': {
    heading: 'How a Web Request Travels (OSI 7 Layers)',
    wrapHeading: 'What the message looks like now',
    nodes: [
      { art: 'laptop', title: 'Laptop (client)', sub: 'App · TLS · Data' },
      { art: 'switch', title: 'Switch', sub: 'Layer 2 · MAC' },
      { art: 'router', title: 'Router', sub: 'Layer 3 · IP' },
      { art: 'server', title: 'Server', sub: 'Port 443 · Reply' },
    ],
    pills: ['Data', 'Frame (MAC)', 'Packet (IP)', '200 OK'],
    chips: [
      { label: 'Data', tone: 'green' },
      { label: 'TCP', tone: 'blue' },
      { label: 'IP Header', tone: 'purple' },
      { label: 'ETH Frame', tone: 'amber' },
    ],
  },
  'net-tcp-udp': {
    heading: 'TCP 3-Way Handshake vs UDP Fire-and-Forget',
    wrapHeading: 'Handshake packets on the wire right now',
    nodes: [
      { art: 'laptop', title: 'Client SYN', sub: 'seq = x' },
      { art: 'server', title: 'Server SYN-ACK', sub: 'ack = x+1' },
      { art: 'laptop', title: 'Client ACK', sub: 'Connected!' },
      { art: 'cloud', title: 'Data / UDP', sub: 'Reliable vs Fast' },
    ],
    pills: ['SYN →', '← SYN-ACK', 'ACK →', 'Stream!'],
    chips: [
      { label: 'SYN (seq=x)', tone: 'blue' },
      { label: 'SYN-ACK (x+1)', tone: 'amber' },
      { label: 'ACK Established', tone: 'green' },
      { label: 'Reliable Stream ✓', tone: 'cyan' },
    ],
  },
  'net-http-https': {
    heading: 'HTTP vs HTTPS Encrypted Request Flow',
    wrapHeading: 'HTTP message & status code right now',
    nodes: [
      { art: 'laptop', title: 'Browser GET', sub: 'https://api...' },
      { art: 'lock', title: 'TLS Encrypt', sub: 'Port 443 padlock' },
      { art: 'server', title: 'API Server', sub: 'Handles route' },
      { art: 'shield', title: 'Status Reply', sub: '200 / 401 / 404 / 500' },
    ],
    pills: ['GET /api', 'TLS Lock', 'Process', '200 OK'],
    chips: [
      { label: 'HTTPS Request', tone: 'blue' },
      { label: 'TLS Encrypted', tone: 'amber' },
      { label: 'Server Routed', tone: 'purple' },
      { label: '200 OK Response ✓', tone: 'green' },
    ],
  },
  'net-dns-ip-mac': {
    heading: 'How DNS Resolves a Domain Name to an IP',
    wrapHeading: 'What your DNS lookup looks like now',
    nodes: [
      { art: 'laptop', title: 'Browser', sub: 'google.com?' },
      { art: 'cache', title: 'OS / Resolver', sub: 'Check cache first' },
      { art: 'dns', title: 'Root → TLD → Auth', sub: 'Finds DNS record' },
      { art: 'server', title: 'IP Returned', sub: '142.250.193.78' },
    ],
    pills: ['google.com', 'Cache Miss', 'Query .com', '142.250.x.x'],
    chips: [
      { label: 'Domain Query', tone: 'blue' },
      { label: 'Recursive Resolver', tone: 'cyan' },
      { label: 'Authoritative NS', tone: 'amber' },
      { label: 'IP + MAC Ready ✓', tone: 'green' },
    ],
  },
  'net-subnetting-cidr': {
    heading: 'IP Classes, Private IPs & Subnetting (CIDR)',
    wrapHeading: 'How bits divide network vs host',
    nodes: [
      { art: 'globe', title: 'IPv4 Address', sub: '32 bits (4 octets)' },
      { art: 'key', title: 'Subnet Mask', sub: '/24 = 255.255.255.0' },
      { art: 'router', title: 'Network ID', sub: 'First addr reserved' },
      { art: 'laptop', title: 'Host Range', sub: '2ⁿ − 2 usable IPs' },
    ],
    pills: ['10.0.1.0/24', 'Mask Bits', 'Net Addr', '254 Hosts'],
    chips: [
      { label: 'Network Bits (24)', tone: 'blue' },
      { label: 'Host Bits (8)', tone: 'amber' },
      { label: 'Broadcast (.255)', tone: 'purple' },
      { label: '254 Usable IPs ✓', tone: 'green' },
    ],
  },
  'net-devices': {
    heading: 'Hub vs Switch vs Router vs Gateway',
    wrapHeading: 'Intelligence level at this device',
    nodes: [
      { art: 'pipe', title: 'Hub (L1)', sub: 'Broadcasts all' },
      { art: 'switch', title: 'Switch (L2)', sub: 'MAC address table' },
      { art: 'router', title: 'Router (L3)', sub: 'IP routing path' },
      { art: 'globe', title: 'Gateway (L7)', sub: 'Cross-protocol' },
    ],
    pills: ['Flood!', 'MAC Match', 'IP Route', 'Translate'],
    chips: [
      { label: 'Hub: L1 Bits', tone: 'amber' },
      { label: 'Switch: L2 MAC', tone: 'cyan' },
      { label: 'Router: L3 IP', tone: 'blue' },
      { label: 'Gateway: L7 App ✓', tone: 'green' },
    ],
  },
  'net-topologies': {
    heading: 'Network Topologies (Bus, Star, Ring, Mesh)',
    wrapHeading: 'Reliability & cable trade-off now',
    nodes: [
      { art: 'pipe', title: 'Bus', sub: '1 shared backbone' },
      { art: 'switch', title: 'Star', sub: 'Central switch' },
      { art: 'clock', title: 'Ring', sub: 'Token loops circle' },
      { art: 'cloud', title: 'Mesh', sub: 'Redundant links' },
    ],
    pills: ['1 Cable', 'Hub Center', 'Loop →', 'Fail-Safe'],
    chips: [
      { label: 'Bus (Low Cost)', tone: 'amber' },
      { label: 'Star (Common LAN)', tone: 'blue' },
      { label: 'Ring (Sequential)', tone: 'purple' },
      { label: 'Mesh (Best Fault) ✓', tone: 'green' },
    ],
  },
  'net-arp-icmp-nat': {
    heading: 'ARP (IP→MAC), ICMP (ping) & NAT Translation',
    wrapHeading: 'Address translation active right now',
    nodes: [
      { art: 'laptop', title: 'Private IP', sub: '192.168.1.5' },
      { art: 'table', title: 'ARP Table', sub: 'IP → MAC lookup' },
      { art: 'router', title: 'NAT Rewrite', sub: 'Maps to Public IP' },
      { art: 'globe', title: 'ICMP Echo', sub: 'ping reply (ms)' },
    ],
    pills: ['Who has IP?', 'MAC Found', 'Public IP', 'RTT 14ms'],
    chips: [
      { label: 'ARP Broadcast', tone: 'amber' },
      { label: 'MAC Cached', tone: 'cyan' },
      { label: 'NAT Mapped', tone: 'purple' },
      { label: 'Echo Reply ✓', tone: 'green' },
    ],
  },
  'net-tls-security': {
    heading: 'TLS/SSL Handshake & Symmetric Encryption',
    wrapHeading: 'Security keys negotiated right now',
    nodes: [
      { art: 'laptop', title: 'Client Hello', sub: 'Supported ciphers' },
      { art: 'shield', title: 'Server Cert', sub: 'Public key + CA' },
      { art: 'key', title: 'Session Key', sub: 'Asymmetric → AES' },
      { art: 'lock', title: 'Secure Pipe', sub: 'Fast AES encrypted' },
    ],
    pills: ['Hello', 'Cert ✓', 'Key Exch', 'AES Lock'],
    chips: [
      { label: 'ClientHello', tone: 'blue' },
      { label: 'CA Cert Verified', tone: 'cyan' },
      { label: 'Shared Secret Key', tone: 'amber' },
      { label: 'Encrypted Tunnel ✓', tone: 'green' },
    ],
  },
  'net-email-file-protocols': {
    heading: 'Email & File Protocols (SMTP, IMAP, POP3, FTP)',
    wrapHeading: 'Protocol step active right now',
    nodes: [
      { art: 'laptop', title: 'Send (SMTP)', sub: 'Push mail (587)' },
      { art: 'server', title: 'Mail Server', sub: 'Stores inbox' },
      { art: 'copy', title: 'IMAP Sync', sub: 'Multi-device (993)' },
      { art: 'disk', title: 'SFTP / SSH', sub: 'Encrypted files' },
    ],
    pills: ['SMTP Push', 'Queued', 'IMAP Sync', 'SFTP File'],
    chips: [
      { label: 'SMTP Send (587)', tone: 'blue' },
      { label: 'POP3 Download', tone: 'amber' },
      { label: 'IMAP Two-Way', tone: 'cyan' },
      { label: 'SFTP Port 22 ✓', tone: 'green' },
    ],
  },
  'net-flow-congestion': {
    heading: 'Flow Control (Sliding Window) & Congestion Control',
    wrapHeading: 'TCP window size right now',
    nodes: [
      { art: 'laptop', title: 'Slow Start', sub: 'cwnd doubles (1,2,4)' },
      { art: 'pipe', title: 'Sliding Window', sub: 'In-flight packets' },
      { art: 'alert', title: 'Packet Loss!', sub: 'Cut window in half' },
      { art: 'chart', title: 'Steady Rate', sub: 'Avoid congestion' },
    ],
    pills: ['cwnd ×2', 'Send 4', 'DROP! ÷2', 'Balanced'],
    chips: [
      { label: 'Slow Start ↑', tone: 'blue' },
      { label: 'Sliding Window', tone: 'cyan' },
      { label: 'Congestion Drop', tone: 'amber' },
      { label: 'Optimal Flow ✓', tone: 'green' },
    ],
  },
  'net-rest-cookies-cors': {
    heading: 'REST APIs, Cookies, JWT & CORS Checks',
    wrapHeading: 'API request headers right now',
    nodes: [
      { art: 'laptop', title: 'Origin App', sub: 'fetch() call' },
      { art: 'shield', title: 'CORS Preflight', sub: 'OPTIONS check' },
      { art: 'key', title: 'JWT / Cookie', sub: 'Auth header sent' },
      { art: 'server', title: 'JSON Reply', sub: '200 OK payload' },
    ],
    pills: ['OPTIONS', 'Allow ✓', 'Bearer JWT', '{ JSON }'],
    chips: [
      { label: 'CORS Origin OK', tone: 'amber' },
      { label: 'Auth Token Valid', tone: 'purple' },
      { label: 'REST Method', tone: 'blue' },
      { label: 'JSON Returned ✓', tone: 'green' },
    ],
  },
  'net-proxy-load-balancer': {
    heading: 'Forward/Reverse Proxy & Load Balancer',
    wrapHeading: 'Traffic distribution path right now',
    nodes: [
      { art: 'laptop', title: 'Many Clients', sub: '10k req / sec' },
      { art: 'lb', title: 'Load Balancer', sub: 'Round Robin / Least' },
      { art: 'server', title: 'App Server A', sub: 'Healthy ✓' },
      { art: 'server', title: 'App Server B', sub: 'Healthy ✓' },
    ],
    pills: ['Request', 'Route →', 'Node A', 'Node B'],
    chips: [
      { label: 'Reverse Proxy Shield', tone: 'blue' },
      { label: 'Health Check Pass', tone: 'cyan' },
      { label: 'Evenly Balanced', tone: 'amber' },
      { label: 'High Availability ✓', tone: 'green' },
    ],
  },
  'net-vpn-tunneling': {
    heading: 'VPN Encrypted Tunnel Over Public Internet',
    wrapHeading: 'How your packet stays hidden right now',
    nodes: [
      { art: 'laptop', title: 'Your Device', sub: 'Real IP hidden' },
      { art: 'vpn', title: 'VPN Encrypt', sub: 'Wrap in outer pkt' },
      { art: 'globe', title: 'Public ISP', sub: 'Sees ciphertext' },
      { art: 'server', title: 'VPN Server', sub: 'Decrypt → target' },
    ],
    pills: ['Plaintext', 'Encrypted!', 'Opaque ISP', 'Target OK'],
    chips: [
      { label: 'Inner Packet', tone: 'blue' },
      { label: 'IPSec / WireGuard', tone: 'amber' },
      { label: 'ISP Sees Noise', tone: 'purple' },
      { label: 'Private & Safe ✓', tone: 'green' },
    ],
  },
  'net-lan-man-wan': {
    heading: 'Network Scale: PAN → LAN → MAN → WAN',
    wrapHeading: 'Coverage area active right now',
    nodes: [
      { art: 'laptop', title: 'PAN (~10m)', sub: 'Bluetooth / USB' },
      { art: 'switch', title: 'LAN (Office)', sub: 'Ethernet / Wi-Fi' },
      { art: 'router', title: 'MAN (City)', sub: 'Fiber backbone' },
      { art: 'globe', title: 'WAN (Global)', sub: 'The Internet' },
    ],
    pills: ['10 m', 'Building', 'City Ring', 'Worldwide'],
    chips: [
      { label: 'PAN (Personal)', tone: 'cyan' },
      { label: 'LAN (High Speed)', tone: 'blue' },
      { label: 'MAN (Metro)', tone: 'amber' },
      { label: 'WAN (Global) ✓', tone: 'green' },
    ],
  },
  'net-packet-headers-mtu': {
    heading: 'Packet Headers, MTU Size & Fragmentation',
    wrapHeading: 'Packet byte budget right now',
    nodes: [
      { art: 'laptop', title: '4000B Data', sub: 'Larger than MTU' },
      { art: 'router', title: 'MTU = 1500B', sub: 'Max Ethernet frame' },
      { art: 'fork', title: 'Fragmented', sub: 'Split into 3 pkts' },
      { art: 'server', title: 'Reassembled', sub: 'Same ID + Offset' },
    ],
    pills: ['4000 B', 'Limit 1500', 'Frag 1/2/3', 'Merged ✓'],
    chips: [
      { label: 'MTU Limit (1500B)', tone: 'amber' },
      { label: 'IP Header (20B)', tone: 'purple' },
      { label: 'Fragment Offset', tone: 'blue' },
      { label: 'Reassembled ✓', tone: 'green' },
    ],
  },
  'net-http-evolution': {
    heading: 'HTTP/1.1 → HTTP/2 Multiplexing → HTTP/3 (QUIC)',
    wrapHeading: 'Request transport active right now',
    nodes: [
      { art: 'pipe', title: 'HTTP/1.1', sub: 'Head-of-line block' },
      { art: 'fork', title: 'HTTP/2', sub: 'Binary streams/TCP' },
      { art: 'cloud', title: 'HTTP/3 QUIC', sub: 'Runs over UDP' },
      { art: 'chart', title: 'Zero HoL', sub: 'Faster mobile loads' },
    ],
    pills: ['1-by-1', 'Multiplex', 'UDP QUIC', 'Fastest!'],
    chips: [
      { label: 'HTTP/1.1 Text', tone: 'amber' },
      { label: 'HTTP/2 Multiplex', tone: 'blue' },
      { label: 'QUIC (UDP + TLS 1.3)', tone: 'purple' },
      { label: '0-RTT Fast Load ✓', tone: 'green' },
    ],
  },
  'net-websockets-polling': {
    heading: 'Polling vs Long-Polling vs SSE vs WebSockets',
    wrapHeading: 'Realtime connection type right now',
    nodes: [
      { art: 'clock', title: 'Short Poll', sub: 'Ask every 2s' },
      { art: 'pipe', title: 'Long Poll', sub: 'Hold till update' },
      { art: 'server', title: 'SSE Stream', sub: 'Server → Client' },
      { art: 'lb', title: 'WebSocket', sub: 'Full-duplex chat' },
    ],
    pills: ['GET...GET', 'Wait...', 'Push →', '⇄ Live!'],
    chips: [
      { label: 'HTTP Polling', tone: 'amber' },
      { label: 'Long Poll Wait', tone: 'cyan' },
      { label: 'SSE 1-Way Push', tone: 'blue' },
      { label: 'WebSocket 2-Way ✓', tone: 'green' },
    ],
  },
  'net-error-routing-protocols': {
    heading: 'Error Detection (CRC) & Routing (OSPF / BGP)',
    wrapHeading: 'Packet safety & path selection now',
    nodes: [
      { art: 'shield', title: 'CRC Checksum', sub: 'Catch flipped bits' },
      { art: 'router', title: 'RIP (Hops)', sub: 'Distance Vector' },
      { art: 'chart', title: 'OSPF (Dijkstra)', sub: 'Link State fast' },
      { art: 'globe', title: 'BGP (Internet)', sub: 'Routes between AS' },
    ],
    pills: ['CRC OK', 'Hop Count', 'Shortest', 'AS Path'],
    chips: [
      { label: 'CRC Error Check', tone: 'cyan' },
      { label: 'RIP (Max 15 hops)', tone: 'amber' },
      { label: 'OSPF Shortest Path', tone: 'blue' },
      { label: 'BGP Global Route ✓', tone: 'green' },
    ],
  },

  /* ==================== OOP (15) ==================== */
  'oop-four-pillars': {
    heading: 'The 4 Pillars of OOP — Runtime Flow',
    wrapHeading: 'What OOP memory & dispatch look like now',
    nodes: [
      { art: 'blueprint', title: 'Encapsulation', sub: 'Private fields + API' },
      { art: 'shield', title: 'Abstraction', sub: 'Hide complexity' },
      { art: 'fork', title: 'Inheritance', sub: 'IS-A reuse' },
      { art: 'vtable', title: 'Polymorphism', sub: 'Same call, many forms' },
    ],
    pills: ['private {}', 'Interface', 'extends', 'override()'],
    chips: [
      { label: 'Encapsulation', tone: 'blue' },
      { label: 'Abstraction', tone: 'cyan' },
      { label: 'Inheritance', tone: 'purple' },
      { label: 'Polymorphism ✓', tone: 'green' },
    ],
  },
  'oop-overloading-overriding': {
    heading: 'Overloading (Compile) vs Overriding (Runtime)',
    wrapHeading: 'Which method binding decides right now',
    nodes: [
      { art: 'blueprint', title: 'Same Name', sub: 'Different params' },
      { art: 'terminal', title: 'Compile Check', sub: 'Static Overload' },
      { art: 'heap', title: 'Child Object', sub: 'Overrides parent' },
      { art: 'vtable', title: 'Runtime vtable', sub: 'Dynamic Override' },
    ],
    pills: ['add(a,b)', 'Compile!', 'new Dog()', 'speak()'],
    chips: [
      { label: 'Compile-Time Overload', tone: 'blue' },
      { label: 'Parameter Match', tone: 'cyan' },
      { label: 'Runtime Override', tone: 'amber' },
      { label: 'Dynamic Dispatch ✓', tone: 'green' },
    ],
  },
  'oop-abstract-vs-interface': {
    heading: 'Abstract Class vs Interface Contract',
    wrapHeading: 'Design rule applied right now',
    nodes: [
      { art: 'blueprint', title: 'Abstract Class', sub: 'State + shared code' },
      { art: 'key', title: 'Interface', sub: 'Pure contract (CAN-DO)' },
      { art: 'heap', title: 'Concrete Class', sub: 'Implements methods' },
      { art: 'shield', title: 'Multiple Impl', sub: 'Avoids diamond bug' },
    ],
    pills: ['extends', 'implements', 'new Car()', 'Flexible!'],
    chips: [
      { label: 'IS-A Abstract Base', tone: 'blue' },
      { label: 'CAN-DO Interface', tone: 'amber' },
      { label: 'Multi-Interface OK', tone: 'purple' },
      { label: 'Clean Contract ✓', tone: 'green' },
    ],
  },
  'oop-constructors-keywords': {
    heading: 'Constructors, Destructors & Initialization Order',
    wrapHeading: 'Object lifecycle active right now',
    nodes: [
      { art: 'ram', title: 'Allocate Heap', sub: 'Reserve bytes' },
      { art: 'blueprint', title: 'Parent Ctor', sub: 'super() runs first' },
      { art: 'heap', title: 'Child Ctor', sub: 'Init own fields' },
      { art: 'gc', title: 'Destructor', sub: 'Cleanup resources' },
    ],
    pills: ['new Obj()', 'super()', 'this.x = x', '~Obj()'],
    chips: [
      { label: 'Memory Allocated', tone: 'blue' },
      { label: 'Parent Initialized', tone: 'cyan' },
      { label: 'Child Ready', tone: 'amber' },
      { label: 'Cleaned Up ✓', tone: 'green' },
    ],
  },
  'oop-class-object': {
    heading: 'Class Blueprint vs Heap Object Instances',
    wrapHeading: 'What memory looks like right now',
    nodes: [
      { art: 'blueprint', title: 'Class Car', sub: '0 bytes (template)' },
      { art: 'stack', title: 'Stack Ref c1', sub: 'Stores address' },
      { art: 'heap', title: 'Heap Object #1', sub: 'color = "Red"' },
      { art: 'copy', title: 'Heap Object #2', sub: 'color = "Blue"' },
    ],
    pills: ['Template', 'ref 0x4A', 'Car #1', 'Car #2'],
    chips: [
      { label: 'Class Blueprint', tone: 'blue' },
      { label: 'Stack Pointer', tone: 'amber' },
      { label: 'Independent Heap #1', tone: 'purple' },
      { label: 'Independent Heap #2 ✓', tone: 'green' },
    ],
  },
  'oop-inheritance-types': {
    heading: 'Inheritance Types & The Diamond Problem',
    wrapHeading: 'Class hierarchy resolution now',
    nodes: [
      { art: 'blueprint', title: 'Base Class A', sub: 'Defines greet()' },
      { art: 'fork', title: 'B & C Inherit A', sub: 'Two paths down' },
      { art: 'alert', title: 'D Ambiguous!', sub: 'Which greet()?' },
      { art: 'shield', title: 'Virtual / Interf.', sub: 'Single A copy ✓' },
    ],
    pills: ['Class A', 'B & C', 'Conflict!', 'Resolved'],
    chips: [
      { label: 'Base A', tone: 'blue' },
      { label: 'Split Paths B/C', tone: 'cyan' },
      { label: 'Diamond Ambiguity', tone: 'amber' },
      { label: 'virtual / interface ✓', tone: 'green' },
    ],
  },
  'oop-composition-aggregation': {
    heading: 'IS-A vs HAS-A (Aggregation vs Composition)',
    wrapHeading: 'Ownership lifetime active right now',
    nodes: [
      { art: 'blueprint', title: 'Association', sub: 'Uses another obj' },
      { art: 'copy', title: 'Aggregation', sub: 'Weak HAS-A (survives)' },
      { art: 'lock', title: 'Composition', sub: 'Strong HAS-A (dies)' },
      { art: 'fork', title: 'Prefer HAS-A', sub: 'Less rigid coupling' },
    ],
    pills: ['Uses', 'Dept→Prof', 'House→Room', 'Flexible!'],
    chips: [
      { label: 'Weak Link (Assoc)', tone: 'cyan' },
      { label: 'Aggregation (Shared)', tone: 'blue' },
      { label: 'Composition (Owned)', tone: 'amber' },
      { label: 'Better Design ✓', tone: 'green' },
    ],
  },
  'oop-solid': {
    heading: 'SOLID Design Principles in Practice',
    wrapHeading: 'Clean architecture principle right now',
    nodes: [
      { art: 'program', title: 'S · Single Resp.', sub: '1 reason to change' },
      { art: 'key', title: 'O · Open/Closed', sub: 'Extend, don’t break' },
      { art: 'fork', title: 'L · Liskov Sub.', sub: 'Safe child swap' },
      { art: 'shield', title: 'I & D · Decouple', sub: 'Small interfaces + DI' },
    ],
    pills: ['1 Job', 'Plug-in', 'Safe Sub', 'Inject DI'],
    chips: [
      { label: 'S: Single Resp.', tone: 'blue' },
      { label: 'O: Open/Closed', tone: 'cyan' },
      { label: 'L: Liskov Safe', tone: 'purple' },
      { label: 'I & D: Decoupled ✓', tone: 'green' },
    ],
  },
  'oop-exception-handling': {
    heading: 'Exception Flow (try → catch → finally)',
    wrapHeading: 'Execution path during an error now',
    nodes: [
      { art: 'terminal', title: 'try { ... }', sub: 'Risky code runs' },
      { art: 'alert', title: 'throw Error!', sub: 'Jumps out instantly' },
      { art: 'shield', title: 'catch (ex)', sub: 'Handles gracefully' },
      { art: 'disk', title: 'finally { }', sub: 'Always closes file' },
    ],
    pills: ['Execute', 'THROW!', 'Handled', 'Cleanup ✓'],
    chips: [
      { label: 'Inside try Block', tone: 'blue' },
      { label: 'Exception Thrown', tone: 'amber' },
      { label: 'Caught Safely', tone: 'cyan' },
      { label: 'finally Always Runs ✓', tone: 'green' },
    ],
  },
  'oop-shallow-deep-copy': {
    heading: 'Shallow Copy vs Deep Copy in Memory',
    wrapHeading: 'What heap pointers look like now',
    nodes: [
      { art: 'heap', title: 'Original Obj', sub: 'addr → [1, 2, 3]' },
      { art: 'copy', title: 'Shallow Copy', sub: 'Shares same list!' },
      { art: 'alert', title: 'Mutate Shared!', sub: 'Both objects change' },
      { art: 'shield', title: 'Deep Copy', sub: 'New cloned list ✓' },
    ],
    pills: ['0x100', 'Same ptr!', 'Side effect', 'New 0x200'],
    chips: [
      { label: 'Original → 0x100', tone: 'blue' },
      { label: 'Shallow → 0x100 (Risk)', tone: 'amber' },
      { label: 'Deep → 0x200 (Safe)', tone: 'green' },
    ],
  },
  'oop-garbage-collection': {
    heading: 'Garbage Collection & Memory Leak Prevention',
    wrapHeading: 'Reachability sweep happening right now',
    nodes: [
      { art: 'stack', title: 'GC Roots', sub: 'Stack refs & statics' },
      { art: 'heap', title: 'Mark Live', sub: 'Trace reachable objs' },
      { art: 'alert', title: 'Unreachable', sub: '0 refs left (garbage)' },
      { art: 'gc', title: 'Sweep & Free', sub: 'Reclaim Heap RAM' },
    ],
    pills: ['Root Scan', 'Mark ✓', 'Orphan!', 'RAM Freed'],
    chips: [
      { label: 'Scan GC Roots', tone: 'blue' },
      { label: 'Live Objects Marked', tone: 'cyan' },
      { label: 'Dead Found', tone: 'amber' },
      { label: 'Heap Reclaimed ✓', tone: 'green' },
    ],
  },
  'oop-this-super-keywords': {
    heading: 'this vs super Pointer Resolution',
    wrapHeading: 'Scope targeted by keyword right now',
    nodes: [
      { art: 'heap', title: 'Current Object', sub: 'this = own instance' },
      { art: 'blueprint', title: 'Field Shadow', sub: 'this.x vs param x' },
      { art: 'fork', title: 'Parent Scope', sub: 'super.method()' },
      { art: 'shield', title: 'Chain Ctor', sub: 'super() runs 1st' },
    ],
    pills: ['this ptr', 'this.age', 'super.fn()', 'super()'],
    chips: [
      { label: 'this → Current Obj', tone: 'blue' },
      { label: 'Resolves Shadowing', tone: 'cyan' },
      { label: 'super → Parent Class', tone: 'amber' },
      { label: 'Clean Chaining ✓', tone: 'green' },
    ],
  },
  'oop-static-dynamic-binding': {
    heading: 'Static vs Dynamic Binding & vtable Pointer',
    wrapHeading: 'Dispatch mechanism running right now',
    nodes: [
      { art: 'terminal', title: 'Static Bind', sub: 'Resolved at compile' },
      { art: 'heap', title: 'vptr Hidden Field', sub: 'Inside every obj' },
      { art: 'vtable', title: 'vtable Lookup', sub: 'Finds child override' },
      { art: 'cpu', title: 'Jump & Execute', sub: 'Actual type wins!' },
    ],
    pills: ['Compile', 'obj->vptr', 'Slot #2', 'Circle!'],
    chips: [
      { label: 'Static (Fast Compile)', tone: 'blue' },
      { label: 'Object vptr Field', tone: 'purple' },
      { label: 'vtable Jump', tone: 'amber' },
      { label: 'Right Override Runs ✓', tone: 'green' },
    ],
  },
  'oop-coupling-cohesion': {
    heading: 'Low Coupling & High Cohesion (Clean Modules)',
    wrapHeading: 'Code quality trait active right now',
    nodes: [
      { art: 'alert', title: 'High Coupling', sub: 'Tangled spaghetti' },
      { art: 'shield', title: 'Low Coupling', sub: 'Plug via interfaces' },
      { art: 'program', title: 'High Cohesion', sub: 'Focused single task' },
      { art: 'chart', title: 'DRY / KISS', sub: 'Easy to test & ship' },
    ],
    pills: ['Tangled!', 'Decoupled', 'Focused', 'Clean ✓'],
    chips: [
      { label: 'Avoid Tight Coupling', tone: 'amber' },
      { label: 'Low Coupling', tone: 'cyan' },
      { label: 'High Cohesion', tone: 'blue' },
      { label: 'Maintainable Code ✓', tone: 'green' },
    ],
  },
  'oop-design-patterns': {
    heading: 'Core GoF Patterns (Singleton, Factory, Strategy, Observer)',
    wrapHeading: 'Pattern solving the design problem now',
    nodes: [
      { art: 'lock', title: 'Singleton', sub: '1 global DB pool' },
      { art: 'heap', title: 'Factory', sub: 'Creates right subtype' },
      { art: 'fork', title: 'Strategy', sub: 'Swap algo runtime' },
      { art: 'lb', title: 'Observer', sub: 'Pub-Sub event notify' },
    ],
    pills: ['1 Instance', 'create()', 'swapAlgo()', 'notifyAll()'],
    chips: [
      { label: 'Singleton (1 Obj)', tone: 'blue' },
      { label: 'Factory (Build)', tone: 'cyan' },
      { label: 'Strategy (Swap)', tone: 'amber' },
      { label: 'Observer (Events) ✓', tone: 'green' },
    ],
  },
};
