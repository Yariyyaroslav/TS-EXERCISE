abstract class Account {
    accountNumber: string;
    protected _balance: number;

    constructor(accountNumber: string, balance: number) {
        this.accountNumber = accountNumber;
        this._balance = balance;
    }

    get balance(): number {
        return this._balance;
    }

    set deposit(value: number) {
        if (value <= 0) throw new Error("Deposit cannot be negative");
        this._balance += value;
    }

    getAccountInfo(): string {
        return `Account ${this.accountNumber}, Balance: ${this._balance}`;
    }

    abstract withdraw(amount: number): void;

    transfer(amount: number, target: Account) {
        this.withdraw(amount);
        target.deposit = amount;
    }
}

class SavingsAccount extends Account {
    interestRate: number;

    constructor(accountNumber: string, balance: number, interestRate: number) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }

    withdraw(amount: number) {
        if (amount > this._balance) throw new Error("Amount exceeds balance");
        this._balance -= amount;
    }

    applyInterest() {
        this._balance += this._balance * (this.interestRate / 100);
    }
}

class CheckingAccount extends Account {
    private overDrawLimit: number;

    constructor(accountNumber: string, balance: number, overDrawLimit: number) {
        super(accountNumber, balance);
        this.overDrawLimit = overDrawLimit;
    }

    withdraw(amount: number) {
        if (this._balance - amount < this.overDrawLimit) {
            throw new Error(`Cannot withdraw. Limit is ${this.overDrawLimit}`);
        }
        this._balance -= amount;
    }
}
const save = new SavingsAccount("SAV-001", 5000, 5);
const check = new CheckingAccount("CHK-001", 5000, 1200);

save.deposit = 500;
save.applyInterest();
save.withdraw(700);
save.transfer(200, check)
check.withdraw(1200);

console.log(save.getAccountInfo());
console.log(check.getAccountInfo());