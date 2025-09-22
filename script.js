 let display = document.getElementById('display');
//  let buttons=document.querySelectorAll('button');
function appendValue(value){
    display.value += value;
}
function clearDisplay(){
    display.value = "";
}

function deleteLast(){
    display.value=display.value.slice(0, -1);
}
function calculate(){
    try{
        display.value = eval(display.value);
    } catch{
        display.value = "Error"
    }
}







// let string = "";
// let arr=Array.from(buttons);
// arr.forEach(button => {
//     button.addEventListener('click', (e) =>{
//         if(e.target.innerHTML == '='){
//             string = eval(string);
//             input.value = string;
//         }

//         else if(e.target.innerHTML == 'AC'){
//             string = "";
//             input.value = string;
//         }
//         else{
//         string += e.target.innerHTML;
//         input.value = string;
//         }
//     })
// })