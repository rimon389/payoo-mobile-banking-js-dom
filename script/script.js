document.getElementById("login-btn").addEventListener("click",function(){
    const nameInput=document.getElementById("input-nb")
    const inputValue=nameInput.value;
    // console.log(inputValue);

    const passInput=document.getElementById("input-pass")
    const passValue=passInput.value;
    // console.log(passValue);

    if(inputValue=='01234567890' && passValue=='1234'){
        alert("login success")
        window.location.assign("./homePage.html")
    }
    else{
        alert("login failed")
        return;
    }
})