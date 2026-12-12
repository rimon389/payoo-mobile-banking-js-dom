// advanced system --------
document.getElementById("cashout-btn").addEventListener("click",function(){
    const agentNumber=getFromInput("agent-number")
    if(agentNumber.length!=11){
        alert("invaild account number")
        return;
    }
    const cashoutAmount=getFromInput("cashout-amount")

     const balanceMan=getBlance()

    const newBlance=balanceMan-Number(cashoutAmount)
    if(newBlance<0){
        alert("invaild amount")
        return;
    }

    const pin=getFromInput("pin-number")
    if(pin==="1234"){
        alert("cashout successful")
        setBalance(newBlance)
        // document.getElementById("balance").innerText=newBlance;
        
        const history=document.getElementById("history-container")
        const newElement=document.createElement("div")
        newElement.innerHTML=`
        <div class="history-card p-4 bg-base-100">
          cashout succesfully ${cashoutAmount} at ${agentNumber}
            ${new Date()}
        </div>
      
        `
          history.appendChild(newElement)
    }
    else{
        alert("invaild pin")
        return;
    }




// medium system---------

// document.getElementById("cashout-btn").addEventListener("click",function(){
//     const agentNumber=getFromInput("agent-number")
//     if(agentNumber.length!=11){
//         alert("invaild account number")
//         return;
//     }
//     const cashoutAmount=getFromInput("cashout-amount")

//      const balance=document.getElementById("balance")
//     const balanceValue=balance.innerText;

//     const newBlance=Number(balanceValue)-Number(cashoutAmount)
//     if(newBlance<0){
//         alert("invaild amount")
//         return;
//     }

//     const pin=getFromInput("pin-number")
//     if(pin==="1234"){
//         alert("cashout successful")
//         balance.innerText=newBlance;
//     }
//     else{
//         alert("invaild pin")
//         return;
//     }

    


    // Normal system
    // // get agent number
    // const agentNumberInput=document.getElementById("agent-number");
    // const agentNumber=agentNumberInput.value;
    // console.log(agentNumber); 
    // if(agentNumber.length!=11){
    //     alert("invaild agent number")
    //     return;
    // }
    // // get amount
    // const cashoutAmountInput=document.getElementById("cashout-amount")
    // const cashoutValue=cashoutAmountInput.value;
    // console.log(cashoutValue);

    // const balance=document.getElementById("balance")
    // const balanceValue=balance.innerText;
    
    // const newBlance=Number(balanceValue)-Number(cashoutValue)
    // if(newBlance<0){
    //     alert("invaild amount")
    //     return;
    // }

    

    // // pin set
    // const pinNumber=document.getElementById("pin-number")
    // const pin=pinNumber.value;
    // if(pin=="1234"){
    //     alert("Cashout successful")
    //     console.log("new balance",newBlance);
    //     balance.innerText=newBlance;
        
    // }
    // else{
    //     alert("invaild pin")
    //     return;
    // }
})