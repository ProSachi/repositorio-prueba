/* const miPromesa = new Promise((resolve, reject) => {

});

miPromesa
  .then(function(resultado) {
    // Código a ejecutar en caso de ÉXITO.
    console.log(resultado); // '¡Todo salió bien!'
  })
  .catch(function(error) {
    // Código a ejecutar en caso de FALLO.
    console.error(error); // '¡Hubo un error!'
  })
  .finally(function() {
    // Código a ejecutar SIEMPRE.
    console.log('La operación ha terminado.');
  });
 */
/* 
  // CON CALLBACK HELL
paso1(function(res1) {
  paso2(res1, function(res2) {
    paso3(res2, function(res3) {
      console.log(res3);
    });
  });
});

// CON PROMESAS ENCADENADAS
paso1()
  .then(function(res1) {
    // Hacemos algo y devolvemos el siguiente paso (que también es una promesa)
    return paso2(res1); 
  })
  .then(function(res2) {
    // El resultado de paso2 llega aquí
    return paso3(res2);
  })
  .then(function(res3) {
    // El resultado final
    console.log(res3);
  })
  .catch(function(error) {
    // UN SOLO .catch() maneja cualquier error de CUALQUIER paso en la cadena.
    console.error('Falló en algún punto:', error);
  });
 */

/*   
  function lanzarMoneda() {
  return new Promise((resolve, reject) => {
    const resultado = Math.random() > 0.5 ? 'cara' : 'sello';
    setTimeout(() => {
      if (resultado === 'cara') {
        resolve('¡Salió Cara! Ganaste.');
      } else {
        reject('Salió Sello. Perdiste.');
      }
    }, 1000);
  });
}

lanzarMoneda()
  .then(respuesta => console.log(respuesta))
  .catch(error => console.error(error));



let resultado;

  if (Math.PI > 4) {
    resultado = "Cara"
  } else {
    resultado = "Sello"
  } */

/* 
function obtenerNumero() {
    return new Promise(resolve => setTimeout(() => resolve(prompt("Ingrese un numero")), 2000));
}
function duplicar(numero) {
    return new Promise(resolve => setTimeout(() => resolve(numero * 2), 2000));
}

alert('Iniciando cálculo...');
obtenerNumero()
    .then(duplicar) // .then(numero => duplicar(numero)) es lo mismo
    .then(resultado => {
        alert('El resultado final es:', resultado); // 10
    })
    .catch(err => console.error(err));

function sumar(a, b) {
    return a + b;
}
 */


// Seleccionamos los elementos del DOM
const tareaInput = document.getElementById('tarea-input');
const tiempoInput = document.getElementById('tiempo-input');
const iniciarBtn = document.getElementById('iniciar-btn');
const notificacionesDiv = document.getElementById('notificaciones');

/**
 * Paso 1: Creamos la función que encapsula la lógica asíncrona
 * y devuelve una promesa.
 */
function programarRecordatorio(tarea, tiempoEnSegundos) {
  // Retornamos un nuevo objeto Promesa
  return new Promise((resolve, reject) => {
    // Validación de la lógica de negocio
    if (tiempoEnSegundos > 10) {
      // Si la condición de error se cumple, rechazamos la promesa.
      reject('Error: El tiempo no puede exceder los 10 segundos.');
      return; // Salimos para que no se ejecute el setTimeout
    }

    // El setTimeout va DENTRO del ejecutor de la promesa
    setTimeout(() => {
      // Cuando el tiempo se cumple, resolvemos la promesa con el mensaje de éxito.
      resolve(`¡Recordatorio! Es hora de: "${tarea}"`);
    }, tiempoEnSegundos * 1000);
  });
}

/**
 * Paso 2: El event listener ahora CONSUME la promesa.
 */
iniciarBtn.addEventListener('click', () => {
  const tarea = tareaInput.value;
  const tiempo = parseInt(tiempoInput.value);

  if (tarea === '' || isNaN(tiempo) || tiempo <= 0) {
    alert('Por favor, completa todos los campos.');
    return;
  }
  
  // Mensaje de confirmación inmediato
  const confirmacion = document.createElement('p');
  confirmacion.innerText = `Recordatorio para "${tarea}" programado...`;
  notificacionesDiv.appendChild(confirmacion);

  // Llamamos a nuestra función y encadenamos .then() y .catch()
  programarRecordatorio(tarea, tiempo)
    .then((mensajeDeExito) => {
      // Este bloque se ejecuta si la promesa se RESUELVE (resolve)
      const mensajeFinal = document.createElement('h2');
      mensajeFinal.innerText = mensajeDeExito;
      notificacionesDiv.appendChild(mensajeFinal);
    })
    .catch((mensajeDeError) => {
      // Este bloque se ejecuta si la promesa se RECHAZA (reject)
      const errorP = document.createElement('p');
      errorP.innerText = mensajeDeError;
      errorP.style.color = 'red';
      notificacionesDiv.appendChild(errorP);
    });

  // Limpiamos los inputs
  tareaInput.value = '';
  tiempoInput.value = '';
});
