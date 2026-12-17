let userName;
let userAge;
let userLocation;
let currentStep = 1;
let secondChance = 1;
let input = document.getElementById('message');
let button = document.getElementById('submit-btn')
button.addEventListener('click', showUserName);
function showUserName(){
    if(input.value === ''){
        return;
    }
    if(currentStep === 1){
    userName = input.value;
    userName = capitalized(userName);
    document.getElementById('answer1').innerHTML = '';
    document.getElementById('answer1').innerHTML += `<p>Your name is ${userName}. That's so cool!</p><p>Next question:</p><p>How old are you?</p><p id="answer2"></p>`;
    input.value = '';
    input.placeholder = 'Type in your age';
    input.type = 'number';
    ++currentStep;
    }
}
button.addEventListener('click', showUserAge);
function showUserAge(){
    if(input.value === ''){
        return;
    }
    if (currentStep === 2) {
        let unit = input.value === '1' ? 'year' : 'years';
        document.getElementById('answer2').innerHTML = `
        <p>You're ${input.value} ${unit} old. You're so big!</p>
        <p>Next question:</p>
        <p>Where do you live?</p>
        <p id="answer3"></p>`;
        userAge = input.value;
        input.value = '';
        input.placeholder = 'Type in where you live';
        input.type = 'text';
        ++currentStep;
}else{
        return;
    }
}
button.addEventListener('click', showUserLocation);
function showUserLocation(){
    if(input.value === ''){
        return;
    }
    if(currentStep === 3){
        userLocation = input.value;
        userLocation = capitalized(userLocation);
        document.getElementById('answer3').innerHTML = '';
        document.getElementById('answer3').innerHTML += `<p>You live in ${userLocation}. Wow that amazing!</p><button id="review" style="width: 100%;max-width: 100%; height: auto; padding: 10px; font-weight: 600; font-size: 1rem;">Do you want to review status?</button><p id="answer4"></p>`;
        input.value = '';
        input.placeholder = '';
        input.type = 'text';
        ++currentStep;
        document.getElementById('review').addEventListener('click', Finish);
    }else{
        return;
    }
}
function Finish(){
    document.getElementById('answer4').innerHTML = '';
    document.getElementById('answer4').innerHTML += `<p>So let's review your status:<div style="background: #1E252F;color: #EFF1F5;border: 2px #313B4A solid;width: 100%; max-width: 600px;height: auto;border-radius: 6px;padding: 20px; margin: 15px auto;"></p><p>Name: ${userName}</p><p>Age: ${userAge}</p><p>Location: ${userLocation}</div></p><p>You are such a wonderful person.<br>Thank you for you time.<br>Byeeeee! 👋</p>`;
}
function capitalized(info){
    return info[0].toUpperCase() + info.slice(1);
}