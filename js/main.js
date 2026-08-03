let preg1="¿Cuantos contienentes hay en el mundo? \n a) 5 \n b) 6 \n c) 7";
let resp1="a";

let preg2="¿Cuantos oseanos hay en el mundo? \n a) 7 \n b) 9 \n c) 5 ";
let resp2="c";

let preg3="¿Cuantos paises hay en el mundo? \n a) 195 \n b) 200 \n c) 180 ";
let resp3="a";

let puntos=0;
let respuestaUsuario="";

const pedirRespuesta=(pregunta) => {
    respuestaUsuario = prompt(pregunta);
    return respuestaUsuario;
    
}

function verificarRespuestas (respuestaUsuario, respuesta) {
    
    if (respuestaUsuario === respuesta) {
        alert("Respuesta correcta");
        return true; 
    } else {
        alert("Respuesta incorrecta");
        return false; 
    }
    return respuestaUsuario === respuesta;
};


for (let i=1; i<=4; i++){

    switch(i){
        case 1:
            respuestaUsuario = pedirRespuesta(preg1);
            if (verificarRespuestas(respuestaUsuario, resp1)) {
                puntos++;
            }
          
            break;  
         case 2:
            respuestaUsuario = pedirRespuesta(preg2);
           if (verificarRespuestas(respuestaUsuario, resp2)) {
                puntos++;
            }
            break;  
            case 3:
                respuestaUsuario = pedirRespuesta(preg3);           
                if (verificarRespuestas(respuestaUsuario , resp3)) {
                    puntos++;
                }
            break;  
            default:
            alert("No hay mas preguntas");
    }}

  

 function resultadoFinal(puntosTotales){
    if (puntosTotales === 3){
        alert("BIEN AHIIII !!! TENES " + puntosTotales + " PUNTOS");
    }   else if (puntosTotales === 2){
        alert("VA QUERIENDO TENES " + puntosTotales + " PUNTOS");
    }
    else{
        alert("MAL AHI TENES " + puntosTotales + " PUNTO");
    }}
    resultadoFinal(puntos);






    