class BankAccount {
    constructor(ownername, balance = 0, accountNumber) {
        this.ownername = ownername;
        this.balance = balance;
        this.accountNumber = accountNumber;
    }
    deposit(amount) {
        this.balance += amount;
        console.log(`${this.ownerName} hisobiga ${amount} so'm qo'shildi. Yangi balans: ${this.balance} so'm`);
    }

   
    withdraw(amount) {
        if (amount > this.balance) {
            console.log(`Xatolik: balansda yetarli mablag' yo'q! Hozirgi balans: ${this.balance} so'm`);
        } else {
            this.balance -= amount;
            console.log(`${this.ownerName} hisobidan ${amount} so'm yechildi. Yangi balans: ${this.balance} so'm`);
        }
    }
    showBalance() {
        console.log(`${this.ownerName} balansida: ${this.balance} so'm mavjud.`);
    }
}



let acc1 = new BankAccount("Ali Valiyev", "ACC123");
let acc2 = new BankAccount("Malika Karimova", "ACC456", 50000); 


acc1.showBalance();     
acc1.deposit(100000);   
acc1.withdraw(30000);  
acc1.withdraw(80000);  
acc1.showBalance();    


acc2.showBalance();   
acc2.deposit(25000);   
acc2.withdraw(60000);  
acc2.withdraw(20000);   
acc2.showBalance();    