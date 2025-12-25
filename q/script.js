/*
================================================
 JavaScript Practical Exam — ATM System
 Rules:
 - Plain JavaScript only (no libraries)
 - Do NOT change the given object structure
 - Use console.log for output
 - Code must run without errors
================================================
*/

// ===============================
// GIVEN DATA (DO NOT MODIFY)
// ===============================
const atmAccount = {
    owner: "Nugo Natroshvili",
    pin: 1234,
    balance: 500,
    dailyLimit: 400,
    failedAttempts: 0,
    isLocked: false,
    transactions: []
};

// ===============================
// TASK 1 — AUTHENTICATION
// ===============================
// Write authenticate(account, enteredPin)
//
// Rules:
// - If account is locked → return false
// - If PIN correct → reset failedAttempts, return true
// - If PIN incorrect → increase failedAttempts
// - Lock account after 3 failed attempts

function authenticate(account, enteredPin) {
    if (account.isLocked){
        console.log("Account  is  locked");
        return false;}
    if (account.pin===enteredPin){
        account.failedAttempts=0;
        console.log("successful");
        return true;
    }else{ 
        account.failedAttempts++;
        console.log("Incorrect pin");
    if (account.failedAttempts>=3){
        account.isLocked=true;
        console.log("Account  is  blocked")}
    return false;
}
}

// ===============================
// TASK 2 — CHECK BALANCE
// ===============================
// Write checkBalance(account)
// Return current balance

function checkBalance(account) {
    return account.balance;
}

// ===============================
// TASK 3 — DEPOSIT MONEY
// ===============================
// Write deposit(account, amount)
//
// Rules:
// - amount must be positive number
// - update balance
// - store transaction:
//   { type: "DEPOSIT", amount: <amount> }
// - return updated balance

function deposit(account, amount) {
    if (amount<=0){
        console.log("Invalid amount")
        return account.balance
    }
    account.balance+=amount;
    account.transactions.push({
        type:"deposit",
        amount:amount
    });
    return account.balance;
}

// ===============================
// TASK 4 — WITHDRAW MONEY
// ===============================
// Write withdraw(account, amount)
//
// Rules:
// - amount must be positive
// - cannot withdraw more than balance
// - cannot exceed dailyLimit (sum of withdrawals per day)
// - update balance
// - store transaction:
//   { type: "WITHDRAW", amount: <amount> }
// - if invalid → return "Transaction failed"

function withdraw(account, amount) {
    if (amount<=0){
        return "transaction failed!"
    }
    if (amount > account.balance){
        return "transaction failed!"
    }
    const todayTotal=getTodayWithdrawTotal(account);
    if (todayTotal+ amount >account.dailyLimit){
        return "transaction  failed"
    }
    account.balance-=amount;
    account.transactions.push({
        type:"Withdraw",
        amount:amount
    });
    return account.balance
}

// ===============================
// TASK 5 — DAILY LIMIT CALCULATION
// ===============================
// Write getTodayWithdrawTotal(account)
// Return total amount withdrawn today

function getTodayWithdrawTotal(account) {
    let  total=0;
    for (let i=0; i<account.transactions.length;i++){
        if  (account.transactions[i].type==="Withdraw"){
            total+=account.transactions[i].amount;
        }
    }
    return  total
}

// ===============================
// TASK 6 — TRANSACTION HISTORY
// ===============================
// Write printTransactions(account)
//
// Output format:
// 1. DEPOSIT: +200
// 2. WITHDRAW: -100

function printTransactions(account) {
    for  (let i=0; i < account.transactions.length;i++){
        const tx = account.transactions[i];
        if (tx.type==="deposit"){
            console.log('${i+1}.Deposit + ${tx.amount}')
        }else{
           console.log('${i+1}.Withdraw - ${tx.amount}')
        }
    }
}

// ===============================
// TASK 7 — LAST N TRANSACTIONS
// ===============================
// Write printLastTransactions(account, count)
//
// Print last <count> transactions
// If count > available, print all

function printLastTransactions(account, count) {
    const  start=Math.max(0,account.transactions.length -count);
    for (let i=start;i <account.transactions.length;i++){
        const tx=account.transactions[i];
        if (tx.type==="Deposit"){
            console.log(`${i+1}.deposit + ${tx.amount}`);
        }else{
            console.log(`${i+1}.deposit - ${tx.amount}`)
        }
    }
}

// ===============================
// TASK 8 — ATM FLOW
// ===============================
// Write atmMenu(account, pin)
//
// Flow example:
// - authenticate
// - show balance
// - deposit
// - withdraw
// - show balance
// - print transactions

function atmMenu(account, pin) {
   if ( !authenticate(account,pin)){
    return
   }
   console.log("curr balance",checkBalance(account));
   console.log("depositing")
   deposit(account,200);
   const  withdrawResult = withdraw(account,100);
   if (withdrawResult==="transaction  failed"){
    console.log(withdrawResult);
   }
   console.log("final  balance",checkBalance(account));
   console.log("history")
   printTransactions(account);
}

// ===============================
// TEST AREA (DO NOT MODIFY)
// ===============================
atmMenu(atmAccount, 1234);