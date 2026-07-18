
const form=document.getElementById('studentForm')
const tableBody=document.getElementById('tableBody')

form.addEventListener("submit",(e)=>{
    e.preventDefault()

    const firstName=document.getElementById('firstName').value
    const lastName=document.getElementById('lastName').value
    const email=document.getElementById('email').value
    const address=document.getElementById('address').value
    const pincode=document.getElementById('pincode').value
    const gender = document.querySelector('input[name="gender"]:checked')?.value || "";
    const country=document.getElementById('country').value
    const state=document.getElementById('state').value


    const tr = document.createElement("tr")

const data=[
    firstName,
    lastName,
    email,
    address,
    pincode,
    gender,
    country,
    state
]

data.forEach((value)=>{
    const td=document.createElement('td')
    td.innerHTML=value
    tr.appendChild(td)
})
tableBody.appendChild(tr)
 form.reset();
})
