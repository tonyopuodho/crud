const AddButton = document.getElementById("add")
const nameElement = document.getElementById("name")
const emailElement = document.getElementById("email")
const submitElement = document.getElementById("submit")
const addFormElement = document.querySelector(".add")
const createElement = document.getElementById("submit")
let tableElement = document.getElementById("table")
const editButtonElement = document.querySelector(".edit")
const editNameElement = document.getElementById("uname")
const editEmailElement = document.getElementById("uemail")
const editButton = document.getElementById("Edit")

let formData = JSON.parse(localStorage.getItem("data")) || []

AddButton.addEventListener('click',() => {
    addFormElement.classList.add("active")
})

createElement.addEventListener("click",(event) => {
    event.preventDefault()
    const name = nameElement.value
    const email = emailElement.value

    formData.push({
        id: Date.now(),
        name: name,
        email: email
    })

    localStorage.setItem("data",JSON.stringify(formData))
    addFormElement.classList.remove("active")
})

let displayTable = () => {
    formData.map((item) => {
        const {id,name,email} = item
        tableElement.innerHTML += `
            <tr>
                    <td>${name}</td>
                    <td>${email}</td>
                    <td>
                        <button onclick="editText(${id})">Edit</button>
                        <button onclick="deleteText(${id})">Delete</button>
                    </td>
            </tr>
        ` 
    })
}

function editText(id) {
    editButtonElement.classList.add("active")
    let findItem = formData.find((x) => x.id === id)
    editNameElement.value = findItem.name
    editEmailElement.value = findItem.email
    
    editButton.addEventListener('click',(event) => {
        event.preventDefault()
        let name = editNameElement.value
        let email = editEmailElement.value        
        let index = formData.findIndex((y) => y.id === id)
        formData[index] = {
            id:id,
            name:name,
            email:email
        }  
        localStorage.setItem("data",JSON.stringify(formData))
        editButtonElement.classList.remove("active")      
    })
    
}

function deleteText(id){
    formData = formData.filter((x) => x.id !== id)
    localStorage.setItem("data",JSON.stringify(formData))
}

displayTable()