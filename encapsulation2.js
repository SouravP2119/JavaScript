class BankAccount {
    #balance;

    constructor(balance){
        this.#balance = balance;
    }

    deposit(amount){
        if(amount>0){
            this.#balance += amount;
        }
    }
    getBalance(){
        return this.#balance;
    }
}

let account1 = new BankAccount(5000);
account1.deposit(5000);
console.log(account1.getBalance());