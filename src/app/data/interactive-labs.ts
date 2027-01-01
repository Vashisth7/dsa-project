import { InteractiveLabConfig } from '../shared/components/interactive-lab/interactive-lab.component';

/**
 * Hand-crafted step-synced interactive labs pairing real values,
 * moving visuals, highlighted code lines, and "What happens next?" predictions.
 */
export const INTERACTIVE_LABS: Record<string, InteractiveLabConfig> = {
  'dbms-acid': {
    id: 'dbms-acid',
    kicker: 'ACID BANK TRANSFER · REAL VALUES',
    title: 'Transfer ₹300: Crash → Rollback → Commit',
    codeLabel: 'SQL Transaction',
    allowVoice: true,
    codeLines: [
      'BEGIN TRANSACTION;',
      "UPDATE accounts SET bal = bal - 300 WHERE user = 'Alice';",
      '-- ⚡ POWER CRASH before crediting Bob!',
      'ROLLBACK; -- undo Alice debit',
      'BEGIN TRANSACTION;',
      "UPDATE accounts SET bal = bal - 300 WHERE user = 'Alice';",
      "UPDATE accounts SET bal = bal + 300 WHERE user = 'Bob';",
      'COMMIT; -- save both permanently',
    ],
    steps: [
      {
        badge: 'Start',
        activeLine: 0,
        sentence: 'Transaction opens: Alice has ₹1000, Bob has ₹500 (total ₹1500).',
        narration:
          'We open a transaction to move 300 rupees from Alice to Bob. Alice starts with 1000, Bob starts with 500, and the total is 1500.',
        view: {
          kind: 'bank',
          alice: 1000,
          bob: 500,
          transferAmount: 300,
          status: 'idle',
          statusBadge: 'BEGIN TRANSACTION',
          lockActive: true,
        },
      },
      {
        badge: 'Debit Alice',
        activeLine: 1,
        sentence: '₹300 is taken from Alice (₹1000 → ₹700), not yet given to Bob.',
        narration:
          'Alice is debited 300 rupees, dropping her balance to 700. Bob is still at 500, so 300 rupees are temporarily in flight.',
        view: {
          kind: 'bank',
          alice: 700,
          bob: 500,
          transferAmount: 300,
          status: 'pending',
          statusBadge: 'IN PROGRESS',
          showInvariantWarning: true,
          lockActive: true,
        },
      },
      {
        badge: 'Crash!',
        activeLine: 2,
        sentence: 'Power fails right now — before Bob receives the ₹300!',
        narration:
          'Oh no! Power crashes before Bob is credited. Predict what an ACID database must do when it restarts.',
        view: {
          kind: 'bank',
          alice: 700,
          bob: 500,
          transferAmount: 300,
          status: 'crash',
          statusBadge: 'POWER CRASH',
          showInvariantWarning: true,
        },
        prediction: {
          question: 'The server crashes with Alice at ₹700 and Bob at ₹500. What happens next?',
          options: [
            {
              label: 'A) Keep Alice at ₹700 and Bob at ₹500 (₹300 lost)',
              correct: false,
              feedback: 'Losing ₹300 violates Atomicity — money can never vanish mid-transfer.',
            },
            {
              label: 'B) Roll Alice back to ₹1000 (total stays ₹1500)',
              correct: true,
              feedback: 'Atomicity means all or nothing — the incomplete debit is undone cleanly!',
            },
            {
              label: 'C) Reset both accounts to ₹0',
              correct: false,
              feedback: 'Recovery only undoes the uncommitted transaction, keeping valid balances intact.',
            },
          ],
        },
      },
      {
        badge: 'Rollback',
        activeLine: 3,
        sentence: 'ROLLBACK restores Alice to ₹1000 — zero money lost (total ₹1500).',
        narration:
          'Rollback undoes Alice debit using the log. Alice is back to 1000, Bob is at 500, and the total is safely 1500 again.',
        view: {
          kind: 'bank',
          alice: 1000,
          bob: 500,
          transferAmount: 300,
          status: 'rollback',
          statusBadge: 'ROLLED BACK',
        },
      },
      {
        badge: 'Retry Debit',
        activeLine: 5,
        sentence: 'We retry: Alice ₹1000 → ₹700 inside a fresh transaction.',
        narration:
          'We retry cleanly inside a new transaction. Alice is debited 300 rupees down to 700.',
        view: {
          kind: 'bank',
          alice: 700,
          bob: 500,
          transferAmount: 300,
          status: 'pending',
          statusBadge: 'RETRYING',
          showInvariantWarning: true,
          lockActive: true,
        },
      },
      {
        badge: 'Credit Bob',
        activeLine: 6,
        sentence: 'Bob receives ₹300 (₹500 → ₹800). Total is ₹1500 again!',
        narration:
          'Bob is credited 300 rupees, raising his balance to 800. Both accounts now add up to 1500 again.',
        view: {
          kind: 'bank',
          alice: 700,
          bob: 800,
          transferAmount: 300,
          status: 'pending',
          statusBadge: 'READY TO COMMIT',
          lockActive: true,
        },
      },
      {
        badge: 'Commit ✓',
        activeLine: 7,
        sentence: 'COMMIT saves both changes to disk permanently (₹700 + ₹800 = ₹1500).',
        narration:
          'Commit writes both updates safely to disk. Even if power cuts out a second later, Alice has 700 and Bob has 800.',
        view: {
          kind: 'bank',
          alice: 700,
          bob: 800,
          transferAmount: 300,
          status: 'commit',
          statusBadge: 'COMMITTED ✓',
        },
      },
    ],
  },

  'oop-four-pillars': {
    id: 'oop-four-pillars',
    kicker: 'THE 4 PILLARS · BANKACCOUNT EXAMPLE',
    title: 'Private Balance, Validation, Inheritance & Override',
    codeLabel: 'Java · BankAccount.java',
    allowVoice: false,
    codeLines: [
      'private double balance = 1000;',
      'acc.balance = -500; // direct write?',
      'public void deposit(double amt) { if (amt > 0) balance += amt; }',
      'public abstract void withdraw(double amt);',
      'class SavingsAccount extends BankAccount { double rate = 4.0; }',
      'BankAccount a = new SavingsAccount(); a.withdraw(200);',
    ],
    steps: [
      {
        badge: 'Encapsulation',
        activeLine: 0,
        sentence: 'balance = ₹1000 is marked private inside BankAccount.',
        narration: 'balance is private inside BankAccount, protecting it from direct external edits.',
        view: {
          kind: 'oop',
          pillar: 'Encapsulation',
          className: 'BankAccount',
          balance: 1000,
          attemptState: 'none',
        },
      },
      {
        badge: 'Blocked!',
        activeLine: 1,
        sentence: 'External code tries acc.balance = -500 directly — rejected!',
        narration: 'Outside code tries to set acc.balance to minus 500 directly.',
        view: {
          kind: 'oop',
          pillar: 'Encapsulation',
          className: 'BankAccount',
          balance: 1000,
          attemptText: 'acc.balance = -500;',
          attemptState: 'rejected',
          attemptNote: 'Compile Error: balance has private access in BankAccount',
        },
        prediction: {
          question: 'Outside code runs `acc.balance = -500;` on a private field. What happens next?',
          options: [
            {
              label: 'A) balance becomes -500',
              correct: false,
              feedback: 'Private fields cannot be written directly from outside the class.',
            },
            {
              label: 'B) Compiler rejects direct access; balance stays ₹1000',
              correct: true,
              feedback: 'Encapsulation forces callers to go through validated methods only!',
            },
            {
              label: 'C) balance silently resets to ₹0',
              correct: false,
              feedback: 'It is caught at compile time before the program even runs.',
            },
          ],
        },
      },
      {
        badge: 'Safe Deposit',
        activeLine: 2,
        sentence: 'acc.deposit(300) checks amt > 0, then updates ₹1000 → ₹1300.',
        narration: 'Calling deposit 300 passes validation and updates balance safely to 1300.',
        view: {
          kind: 'oop',
          pillar: 'Encapsulation',
          className: 'BankAccount',
          balance: 1300,
          attemptText: 'acc.deposit(300);  // 300 > 0 ✓',
          attemptState: 'allowed',
          attemptNote: 'Allowed through public method — balance updated to ₹1300',
        },
      },
      {
        badge: 'Abstraction',
        activeLine: 3,
        sentence: 'Callers just use withdraw(amt) while internal checks stay hidden.',
        narration: 'Abstraction exposes withdraw while hiding balance validation inside subclasses.',
        view: {
          kind: 'oop',
          pillar: 'Abstraction',
          className: 'abstract BankAccount',
          balance: 1300,
          attemptText: 'public abstract void withdraw(double amt);',
          attemptState: 'inherited',
          attemptNote: 'Simple public contract — hides internal fee & limit rules',
        },
      },
      {
        badge: 'Inheritance',
        activeLine: 4,
        sentence: 'SavingsAccount reuses balance & deposit() and adds rate = 4%.',
        narration: 'SavingsAccount inherits balance and deposit, adding an interest rate.',
        view: {
          kind: 'oop',
          pillar: 'Inheritance',
          className: 'SavingsAccount extends BankAccount',
          balance: 1300,
          extraField: 'interestRate = 4.0% (added in child)',
          attemptText: 'Reuses deposit() + private balance logic',
          attemptState: 'inherited',
          attemptNote: 'IS-A relationship avoids duplicating account code',
        },
      },
      {
        badge: 'Polymorphism',
        activeLine: 5,
        sentence: 'a.withdraw(200) runs SavingsAccount rules (₹1300 → ₹1100).',
        narration: 'Same withdraw call runs SavingsAccount override automatically.',
        view: {
          kind: 'oop',
          pillar: 'Polymorphism',
          className: 'BankAccount ref → SavingsAccount',
          balance: 1100,
          extraField: 'Savings rule: keep min ₹500 ✓',
          attemptText: 'a.withdraw(200);  // runs SavingsAccount.withdraw()',
          attemptState: 'dispatched',
          attemptNote: 'Runtime object decides behavior — ₹1300 → ₹1100',
        },
      },
    ],
  },
};
