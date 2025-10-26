let myLeads = JSON.parse(localStorage.getItem("myLeads"));
if(!myLeads){
    myLeads = [];
} 
const inputEl = document.getElementById("input-el")
const inputBtn = document.getElementById("input-btn")
const ulEl = document.getElementById("ul-el")
const deleteBtn = document.querySelector("#delete-btn");
const tabBtn = document.querySelector("#tab-btn");

inputBtn.addEventListener("click", function() {
    if(myLeads.includes(inputEl.value)){
        return
    }
    myLeads.push(inputEl.value)
    inputEl.value = ""
    render(myLeads)
    localStorage.setItem("myLeads", JSON.stringify(myLeads));
})

deleteBtn.addEventListener("dblclick", ()=>{
    myLeads=[];
    localStorage.clear()
    render([])
})

tabBtn.addEventListener("click", () =>{
    chrome.tabs.query({active:true, currentWindow: true}, (tabs)=>{
        const link = JSON.stringify(tabs[0].url).slice(1)
        if(myLeads.includes(link)){
            return
        }
        myLeads.push(link);
        localStorage.setItem("myLeads", JSON.stringify(myLeads));
        render(myLeads)
    })
})

function render(leads) {
    let listItems = ""
    for (let i = 0; i < leads.length; i++) {
        let hrefLink = leads[i];
        if (!hrefLink.startsWith("https://")){
            hrefLink = "https://" + leads[i]
        }
        listItems += `
            <li>
                <a target='_blank' href='${hrefLink}'>
                    ${leads[i]}
                </a>
            </li>
        `
    }
    ulEl.innerHTML = listItems  
}

render(myLeads)