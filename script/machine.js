
function getFromInput(id){
    const input=document.getElementById(id)
    const value=input.value;
    // console.log(id,value);
    return value;
}


function getBlance(){
    const balance=document.getElementById("balance")
    const balanceValue=balance.innerText;
    return Number(balanceValue)
}


function setBalance(value){
    const set=document.getElementById("balance")
    set.innerText=value;
}


function showOnly(id){
    const addMoney=document.getElementById("add-money")
    const cashout=document.getElementById("Cashout")
    const history=document.getElementById("history")

    addMoney.classList.add("hidden")
    cashout.classList.add("hidden")
    history.classList.add("hidden")

    const selected=document.getElementById(id)
    selected.classList.remove("hidden")
    
}