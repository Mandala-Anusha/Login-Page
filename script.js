function register(){

let username=document.getElementById("regUser").value
let password=document.getElementById("regPass").value

localStorage.setItem("username",username)
localStorage.setItem("password",password)

alert("Registered Successfully")

showLogin()
}

function login(){

let user=document.getElementById("loginUser").value
let pass=document.getElementById("loginPass").value

let storedUser=localStorage.getItem("username")
let storedPass=localStorage.getItem("password")

if(user===storedUser && pass===storedPass){

document.getElementById("login").style.display="none"
document.getElementById("dashboard").style.display="block"

}
else{

alert("Invalid Login")

}

}

function logout(){

document.getElementById("dashboard").style.display="none"
document.getElementById("login").style.display="block"

}

function showLogin(){

document.getElementById("register").style.display="none"
document.getElementById("login").style.display="block"

}