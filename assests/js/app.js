const stdcontainer = document.getElementById('stdcontainer')
const stdform = document.getElementById('stdform')
const fname = document.getElementById('fname')
const lname = document.getElementById('lname')
const email = document.getElementById('email')
const contact = document.getElementById('contact')
const addstd = document.getElementById('addstd')
const updatestd = document.getElementById('updatestd')


let stdArr =JSON.parse(localStorage.getItem('stdArr')) || []


function templating(arr){
    let result =``

    arr.forEach((ele,i) =>{
        result +=`<tr id='${ele.std_id}'>
					<td>${i+1}</td>
					<td>${ele.fname} ${ele.lname}</td>
					<td>${ele.email}</td>
					<td>${ele.contact}</td>
                    <td><i class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i></td>
                    <td><i class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i></td>
				    </tr>`
    })


    stdcontainer.innerHTML = result
}

function onsubmit(ele){
    ele.preventDefault()
    
    let newstd ={
        fname : fname.value,
        lname : lname.value,
        email : email.value,
        contact : contact.value,
        std_id : Date.now().toString()
    }

    stdArr.push(newstd)

    localStorage.setItem('stdArr',JSON.stringify(stdArr))
        
    stdform.reset()

    let tr = document.createElement('tr')
    tr.id = newstd.std_id
    tr.innerHTML = `<td>${stdArr.length}</td>
					<td>${newstd.fname} ${newstd.lname}</td>
					<td>${newstd.email}</td>
					<td>${newstd.contact}</td>
                    <td><i class="fa-regular fa-pen-to-square fa-2x text-success" onclick="Onedit(this)"></i></td>
                    <td><i class="fa-solid fa-trash fa-2x text-danger" onclick="OnRemove(this)"></i></td>
				 `

    stdcontainer.append(tr)
}

function OnRemove(ele){
    let removeId = ele.closest('tr').id

    let index = stdArr.findIndex(ele => ele.std_id == removeId)

    let removeObj = stdArr.splice(index,1)

    ele.closest('tr').remove()


}

function Onedit(ele){
    let editId = ele.closest('tr').id

    localStorage.setItem('editId',editId)

    let editObj = stdArr.find(ele => ele.std_id == editId)

    fname.value = editObj.fname
    lname.value = editObj.lname
    email.value = editObj.email
    contact.value = editObj.contact

    addstd.classList.add('d-none')
    updatestd.classList.remove('d-none')

}

function onupdate(){
    let updateId = localStorage.getItem('editId')|| 0;

    let updateObj ={
        fname : fname.value,
        lname : lname.value,
        email : email.value,
        contact : contact.value,
        std_id : updateId
    }

    let index = stdArr.findIndex(ele => ele.std_id == updateId)

    stdArr[index] = updateObj

    let td = document.getElementById(updateId).children

    td[1].innerText = `${updateObj.fname} ${updateObj.lname}`
    td[2].innerText = updateObj.email
    td[3].innerText = updateObj.contact

    addstd.classList.remove('d-none')
    updatestd.classList.add('d-none')
}


templating(stdArr)
stdform.addEventListener('submit',onsubmit)
updatestd.addEventListener('click',onupdate)
