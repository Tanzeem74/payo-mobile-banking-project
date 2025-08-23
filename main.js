const validPin=1234;
const validAccount=1795926718;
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