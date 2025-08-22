document.getElementById("loginBtn").addEventListener("click",function(e){
    e.preventDefault();
    const mobileNumber=1795926718;
    const pin=1234;
    const mobileNumberValue=parseInt(document.getElementById("mobile-number").value);
    const pinNumberValue=parseInt(document.getElementById("pin-number").value);
    if(mobileNumber===mobileNumberValue && pin===pinNumberValue){
        window.location.href="./main.html"
    }
    else{
        alert("Invalid mobile number or pasword");
    }
})