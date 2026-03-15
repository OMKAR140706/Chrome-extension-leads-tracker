let myLeads=[]
const inputEl=document.querySelector("#input-el")// the main difference between const and let is that const cannot be reassigned its constant
const inputbutton=document.querySelector("#input-btn")
const ulEl=document.querySelector("#ul-el")
const deleteBtn=document.querySelector("#delete-btn")
const tabBtn=document.querySelector("#tab-btn")

inputbutton.addEventListener
(
    "click",function()
    {
        myLeads.push(inputEl.value)
        inputEl.value=""
        localStorage.setItem("myLeads",JSON.stringify(myLeads))//store the array in the local storage as a string
        render(myLeads)
        

    }
)
const leadsFromLocalStorage=JSON.parse(localStorage.getItem("myLeads"))//get the value from the local storage and convert it back to an array
if(leadsFromLocalStorage)
{
    myLeads=leadsFromLocalStorage
    render(myLeads)
}
function render(leads)
{
    let listItems=""//empty string assigned 
    for(let i=0;i<leads.length;i++)
    {
        //listItems+="<li><a target='_blank' href=' "+myLeads[i]+"' target='_blank'>"+myLeads[i]+"</a></li>" //store all the values in listItems
        listItems+=`
        <li>
            <a target='_blank' href='${leads[i]}'>
                ${leads[i]}
            </a>
        </li>
    `
    }
    ulEl.innerHTML=listItems//update the html
}
deleteBtn.addEventListener
(
    "dblclick",function()
    {
        localStorage.clear()
        myLeads=[]
        render(myLeads)
    }
)

tabBtn.addEventListener
(

    "click",function()
    {
        //console.log(tabs[0].url)
        //grab the url of the current tab
        chrome.tabs.query({active:true,currentWindow:true},function(tabs)//there can be multiple tabs but we want the active tab in the current window so we will use the query method of the chrome.tabs API to get the current tab url
        {
            let activeTab=tabs[0]
            let activeTabUrl=activeTab.url
            myLeads.push(activeTabUrl)
            localStorage.setItem("myLeads",JSON.stringify(myLeads))
            render(myLeads)
        })
    }
      
    


)

//function renderLead()
//{
    //let listItem="<li>"+inputEl.value+" "+"</li>"
 
    //ulEl.innerHTML+=listItem
    
//}
