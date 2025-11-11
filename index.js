let email = document.querySelector("#exampleInputEmail1")
let senha = document.querySelector("#exampleInputPassword1")
let login = document.querySelector("#login")

let emailbanco = "fulanodeatal@gmail.com"
let senhabanco = "pedro123"
login.addEventListener("click",(e)=>{
e.preventDefault();
if(email.value === emailbanco && senha.value === senhabanco)
{ 

    alert("acesso permitido")

}else{
    console.log(email.value,semha.value)
    alert("acesso negado")
}
})