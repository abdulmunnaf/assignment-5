const issues = []

for (let i = 1; i <= 20; i++) {

issues.push({
id: i,
title: "Fix Navigation Menu On Mobile Devices",
desc: "The navigation menu doesn't collapse properly on mobile devices.",
status: i % 3 === 0 ? "closed" : "open",
priority: ["high","medium","low"][i%3],
user: "john_doe"
})

}

const container = document.getElementById("issuesContainer")

function priorityColor(priority){

if(priority==="high") return "bg-red-100 text-red-600"
if(priority==="medium") return "bg-yellow-100 text-yellow-600"
if(priority==="low") return "bg-gray-200 text-gray-600"

}

function renderIssues(filter="all"){

container.innerHTML=""

issues.forEach(issue=>{

if(filter!=="all" && issue.status!==filter) return

const card=document.createElement("div")

card.className=`
bg-white p-5 rounded-xl shadow cursor-pointer
border-t-4
${issue.status==="closed"?"border-purple-500":"border-green-500"}
`

card.innerHTML=`

<div class="flex justify-between mb-3">

<span class="${priorityColor(issue.priority)} text-xs px-3 py-1 rounded-full uppercase">
${issue.priority}
</span>

</div>

<h3 class="font-semibold mb-2">
${issue.title}
</h3>

<p class="text-gray-500 text-sm mb-4">
${issue.desc}
</p>

<div class="flex gap-2 mb-4 text-xs">

<span class="bg-red-100 text-red-600 px-2 py-1 rounded">
BUG
</span>

<span class="bg-yellow-100 text-yellow-600 px-2 py-1 rounded">
HELP WANTED
</span>

</div>

<p class="text-xs text-gray-400">
#${issue.id} by ${issue.user} • 1/15/2024
</p>

`

card.onclick=()=>openModal(issue)

container.appendChild(card)

})

}

renderIssues()


const buttons=document.querySelectorAll(".filterBtn")

buttons.forEach(btn=>{

btn.onclick=()=>{

buttons.forEach(b=>{
b.classList.remove("bg-purple-600","text-white")
})

btn.classList.add("bg-purple-600","text-white")

renderIssues(btn.dataset.filter)

}

})


function openModal(issue){

document.getElementById("modal").classList.remove("hidden")
document.getElementById("modal").classList.add("flex")

document.getElementById("modalTitle").textContent=issue.title
document.getElementById("modalDesc").textContent=issue.desc
document.getElementById("modalUser").textContent=issue.user

const priority=document.getElementById("modalPriority")

priority.textContent=issue.priority.toUpperCase()

if(issue.priority==="high")
priority.className="bg-red-100 text-red-600 px-3 py-1 rounded-full"

if(issue.priority==="medium")
priority.className="bg-yellow-100 text-yellow-600 px-3 py-1 rounded-full"

if(issue.priority==="low")
priority.className="bg-gray-200 text-gray-600 px-3 py-1 rounded-full"

}

document.getElementById("closeModal").onclick=()=>{

document.getElementById("modal").classList.add("hidden")

}