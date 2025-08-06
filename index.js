const dataFilePath="./data.json";
const charts=document.getElementById("charts");

let chartDetails=[];

async function fetchData(filePath){
    try{
        const response=await fetch(filePath);
        const data=await response.json();
        return data;
    }
    catch(error){
        return error;
    }
}

function createChartData(data){
    const maximumAmount=maxAmount(data);
    data.forEach(element => {
        const component=document.createElement("div");
        const box=document.createElement("div");
        const day=document.createElement("p");
        const value=document.createElement("div");

        component.classList.add("component","flex","flex-col-reverse","space-y-2","items-center","w-1/8");
        box.classList.add("box","w-full","rounded-sm","sm:rounded-lg","bg-red500/100","hover:cursor-pointer","hover:bg-red500/50");
        box.style.height=`${Number(element.amount).toFixed(0)*4}px`;
        if(maximumAmount===element.amount){
            box.classList.remove("bg-red500/100","hover:bg-red500/50");
            box.classList.add("bg-blue300/100","hover:bg-blue300/50");
        }
        day.classList.add("text-brown400","font-[400]");
        day.innerText=element.day;
        value.classList.add("hidden","value","bg-black","text-white","p-2","rounded-lg","font-[700]","mb-2");
        value.innerText=`$${element.amount}`;

        component.appendChild(day);
        component.appendChild(box);
        component.appendChild(value);
        box.addEventListener("mouseover",() => {
            value.classList.remove("hidden");
        });
        box.addEventListener("mouseout",() => {
            value.classList.add("hidden");
        });
        charts.appendChild(component);
    });
}

function maxAmount(data){
    let max=data[0].amount;
    for(let index=1;index<data.length;index++){
        if(data[index].amount>max){
            max=data[index].amount;
        }
    }
    return max;
}

async function loadCharts(){
    chartDetails=await fetchData(dataFilePath);
    createChartData(chartDetails);
}

function displayValue(e){
    const element=e.target;
    element.classList.remove("hidden");
}

function hideValue(e){
    const element=e.target;
    element.classList.remove("hidden");
}

loadCharts();

