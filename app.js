let randomnumber = Math.floor(Math.random() * 10) + 1;
function checkguess() {
    let userguess = document.querySelector("#userinput").value;
    let result = document.querySelector("#result");
    if (userguess == "") {
        result.innerHTML = "please enter a number";
    }
    else if (userguess == randomnumber) {
        result.innerHTML = "Congratulations You Guess It Right";
    } else if (userguess > randomnumber) {
        result.innerHTML = "To high number ";
    } else {
        result.innerHTML = "Too low try a bigger number";
    }

}


