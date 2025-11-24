let boton=document.getElementById("boton")
boton.addEventListener("click",function(evento){
    evento.preventDefault()
    
    let cajaUsuario=document.getElementById("cajausuario")
    let cajaCorreo=document.getElementById("cajacorreo")
    let cajaCiudad=document.getElementById("cajaciudad")
    let cajaDocumento=document.getElementById("cajadocumento")
    let cajaTelefono=document.getElementById("cajatelefono")
    let cajaContraseña=document.getElementById("cajacontraseña")

    let datosDelFormulario={
        usuaro:cajaUsuario.value, 
        correo:cajaCorreo.value,
        ciudad:cajaCiudad.value,
        telefono:cajaTelefono.value,
        contraseña:cajaContraseña.value,
    }
})