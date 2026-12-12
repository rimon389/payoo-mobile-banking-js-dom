document.getElementById("add-money-btn").addEventListener("click",function(){
    const bank=getFromInput("add-money-bank")
    
    if(bank=="Select bank"){
        alert("invaild bank account")
        return;
    }
    
    const bankAccounNb=getFromInput("bank-number")
    if(bankAccounNb.length!=11){
        alert("invaild bank account number")
        return;
    }
    

    const amoundAdd=getFromInput("addmoney-amount")
    const currentBlance=getBlance();
    const newBlance=currentBlance+Number(amoundAdd);


    const pin=getFromInput("add-pin-number")
    if(pin==="1234"){
        alert(`amount add succesfully ${bank}
            ${new Date()}`)
        setBalance(newBlance)

        const history=document.getElementById("history-container")
        const newElement=document.createElement("div")
        newElement.innerHTML=`
        <div class="history-card p-4 bg-base-100">
        amount add succesfully ${bank}
            ${new Date()}
        </div>
      
        `
          history.appendChild(newElement)
    }
    else{
        alert("invaild pin")
        return;
    }

})