"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class LibraryAccount {
    memberName;
    fineAmount;
    memberPin;
    borrowedBooks = 0;
    constructor(name, fine, pin) {
        this.memberName = name;
        this.fineAmount = fine;
        this.memberPin = pin;
    }
    payFine(amount, enteredPin) {
        if (this.verifyPin(enteredPin)) {
            if (this.fineAmount >= amount) {
                this.fineAmount -= amount;
                console.log(`₹${amount} fine paid successfully.`);
                console.log(`Remaining Fine: ₹${this.fineAmount}`);
            }
            else {
                console.log("Payment exceeds pending fine.");
            }
        }
        else {
            console.log("Incorrect PIN. Payment failed.");
        }
    }
    verifyPin(pin) {
        return this.memberPin === pin;
    }
}
class PremiumLibraryAccount extends LibraryAccount {
    borrowBonusBook() {
        this.borrowedBooks++;
        console.log(`Bonus Book Borrowed! Total Borrowed Books: ${this.borrowedBooks}`);
    }
}
const account = new LibraryAccount("Sneha", 1000, 5678);
console.log(`Welcome, ${account.memberName}!`);
account.payFine(500, 5678);
