
const cartoes = document.querySelectorAll('.content-card')
const observador = new IntersectionObserver((entradas)=>{ 
    entradas.forEach(entrada =>{
    if (entrada.isIntersecting){
        entrada.target.classList.add('visivel')
     }
    })   
})
cartoes.forEach(cartao=>{
    observador.observe(cartao)
})


let titulo = document.getElementById ('titulo')
let textOriginal = titulo.textContent
titulo.textContent = ''
let contador = 0 
function resetarTexto(){
    titulo.textContent=''
    contador=0
    digitarTexto()
}
function digitarTexto(){
    if (contador < textOriginal.length){
        titulo.textContent += textOriginal.charAt(contador)
        contador ++
        setTimeout(digitarTexto, 50)
    } else {
        setTimeout(resetarTexto,4000)
    }  
}

digitarTexto()
setTimeout(digitarTexto, 500)





console.log(document.querySelectorAll('.content-card').length)

