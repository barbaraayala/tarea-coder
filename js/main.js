
let puntos=0;
let respuestaUsuario="";

for (let i=1; i<=4; i++){

    switch(i){
        case 1:
            respuestaUsuario=prompt("Pregunta 1: ¿Cuantos contienentes hay en el mundo? \n a) 5 \n b) 6 \n c) 7");
            if (respuestaUsuario === "a") {   
                alert("Respuesta correcta");
                puntos++;
            }else{
                alert("Respuesta incorrecta");
            }
            break;  
         case 2:
            respuestaUsuario=prompt("Pregunta 2: ¿Cuantos oseanos hay en el mundo? \n a) 7 \n b) 9 \n c) 5 ");   
            if (respuestaUsuario === "c") {   
                alert("Respuesta correcta");
                puntos++;
            }else{
                alert("Respuesta incorrecta");
            }
            break;  
            case 3:
            respuestaUsuario=prompt("Pregunta 3: ¿Cuantos paises hay en el mundo? \n a) 195 \n b) 200 \n c) 180 ");
            if (respuestaUsuario === "a") {   
                alert("Respuesta correcta");
                puntos++;
            }else{
                alert("Respuesta incorrecta");
            }
            break;  
            default:
            alert("No hay mas preguntas");
    }}

    if (puntos === 3){
        alert("BIEN AHIIII !!! TENES " + puntos + " PUNTOS"); ;
    }else if (puntos === 2){
        alert("VA QUERIENDO TENES " + puntos + " PUNTOS");
    }else{
        alert("MAL AHI TENES " + puntos + " PUNTO");
    }