let randomNumber = Math.floor(Math.random()*10)+1;
function checkGuess(){
    let guess = Number(document.getElementById('guess').value);

    if(guess === randomNumber){
        document.getElementById('message').innerHTML = 'correct';
    }
    else if(guess > randomNumber){
        document.getElementById('message').innerHTML = 'Too high';
    }
    else {
        document.getElementById('message').innerHTML = 'Too Low';
    }
}