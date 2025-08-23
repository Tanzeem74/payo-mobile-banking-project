const validPin=1234;
const validAccount=1795926718;

// add money feature
document.getElementById("addBtn").addEventListener("click",function(e){
    e.preventDefault();
    const bank=document.getElementById("Bank").value;
    const accountNO=document.getElementById("ac-number").value;
    const amount=parseInt(document.getElementById("amount").value);
    const pin=document.getElementById("add-pin").value;

    const currentAmount=parseInt(document.getElementById("available-money").innerText);
    if(accountNO!=validAccount){
        alert('provide your valid account number');
        return;
    }
    if(pin!=validPin){
        alert('provide your valid pin number')
        return;
    }
    document.getElementById("available-money").innerText=amount+currentAmount;

})

// cashout feature
document.getElementById("withdraw-btn").addEventListener("click",function(e){
    e.preventDefault();
    const withdrawAmount=parseInt(document.getElementById("withdraw-amount").value);
    const currentAmount=parseInt(document.getElementById("available-money").innerText);
    const pin=document.getElementById("cash-pin").value;
    if(pin!=validPin){
        alert('provide your valid pin number')
        return;
    }
    document.getElementById("available-money").innerText=currentAmount-withdrawAmount;

})
document.getElementById("add-btn").addEventListener("click",function(e){
    document.getElementById("cashout-parent").style.display="none";
    document.getElementById("add-money-parent").style.display="block";
})

document.getElementById("cashout-btn").addEventListener("click",function(e){
    document.getElementById("add-money-parent").style.display="none";
    document.getElementById("cashout-parent").style.display="block";
})