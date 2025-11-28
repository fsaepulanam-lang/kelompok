// script.js

// Tab navigation
const tabs = document.querySelectorAll('.tab-btn');
const sections = document.querySelectorAll('.section');
tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
        sections.forEach(sec => sec.classList.remove('active'));
        document.getElementById(tab.dataset.target).classList.add('active');
    });
});

// --- Number to English Words ---
document.getElementById('convertNumberBtn').addEventListener('click', convertNumber);
function convertNumber(){
    const num = parseInt(document.getElementById('numberInput').value);
    if(isNaN(num)) { 
        document.getElementById('numberResult').innerHTML='Masukkan angka valid'; 
        return; 
    }
    document.getElementById('numberResult').innerHTML = numberToWords(num);
}

function numberToWords(num){
    const ones=["","one","two","three","four","five","six","seven","eight","nine"];
    const teens=["ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen"];
    const tens=["","","twenty","thirty","forty","fifty","sixty","seventy","eighty","ninety"];
    if(num===0) return "zero";
    if(num<10) return ones[num];
    if(num<20) return teens[num-10];
    if(num<100) return tens[Math.floor(num/10)] + (num%10!==0 ? "-"+ones[num%10] : "");
    if(num<1000) return ones[Math.floor(num/100)] + " hundred" + (num%100!==0 ? " "+numberToWords(num%100) : "");
    if(num<100000) return numberToWords(Math.floor(num/1000)) + " thousand" + (num%1000!==0 ? " "+numberToWords(num%1000) : "");
    return "number too large";
}

// --- Temperature Converter ---
document.getElementById('convertTempBtn').addEventListener('click', convertTemp);
function convertTemp(){
    const val = parseFloat(document.getElementById('tempInput').value);
    const type = document.getElementById('tempType').value;
    if(isNaN(val)){ 
        document.getElementById('tempResult').innerText='Masukkan suhu valid'; 
        return; 
    }
    let c,f,k;
    if(type==='c'){ c=val; f=c*9/5+32; k=c+273.15; }
    else if(type==='f'){ f=val; c=(f-32)*5/9; k=c+273.15; }
    else{ k=val; c=k-273.15; f=c*9/5+32; }
    document.getElementById('tempResult').innerHTML = `🌡️ Celsius: ${c.toFixed(2)} °C, Fahrenheit: ${f.toFixed(2)} °F, Kelvin: ${k.toFixed(2)} K`;
}

// --- Currency Converter ---
document.getElementById('convertMoneyBtn').addEventListener('click', convertMoney);
const rates = {IDR:{USD:0.000067, EUR:0.000061}, USD:{IDR:15000, EUR:0.91}, EUR:{IDR:16500, USD:1.10}};
function convertMoney(){
    const val = parseFloat(document.getElementById('moneyInput').value);
    const from = document.getElementById('moneyFrom').value;
    const to = document.getElementById('moneyTo').value;
    if(isNaN(val)){ 
        document.getElementById('moneyResult').innerText='Masukkan jumlah valid'; 
        return; 
    }
    let result = (from===to)? val : val*rates[from][to];
    const flags = {IDR:'🇮🇩', USD:'🇺🇸', EUR:'🇪🇺'};
    document.getElementById('moneyResult').innerHTML = `${flags[from]} ${val} ${from} = ${flags[to]} ${result.toFixed(2)} ${to}`;
}

// --- KALKULATOR ---
let calcValue = "";

function pressKey(key){
    calcValue += key;
    document.getElementById('calc-display').value = calcValue;
}

function calculate(){
    try{
        calcValue = eval(calcValue).toString();
        document.getElementById('calc-display').value = calcValue;
    } catch {
        document.getElementById('calc-display').value = "Error";
        calcValue = "";
    }
}

function clearCalc(){
    calcValue = "";
    document.getElementById('calc-display').value = "";
}