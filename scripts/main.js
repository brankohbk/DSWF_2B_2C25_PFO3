/** 1. Calcular el área de un rectángulo
Escribe una función que reciba la longitud y el ancho de un rectángulo y devuelva su área.
La funcion no debe devolver un console.log() sino retornar un valor, llamaremos a la funcion dentro de un
console.log() . */

function calcularAreaRectangulo(ancho, largo) {
  return ancho * largo
}
console.log("%c1. Calcular el área de un rectángulo", 'font-size:1.5rem;color:red;')
console.log('calcularAreaRectangulo(8,5)')
console.log(calcularAreaRectangulo(8, 5))
console.log("\n")


/** 2. Contar palabras en una cadena
Escribe una función que reciba una cadena de texto (string) y devuelva la cantidad de palabras en la cadena
*/

function contarPalabras(frase) {
  return frase.split(" ").length
}
console.log("%c2. Contar palabras en una cadena", 'font-size:1.5rem;color:red;')
console.log('contarPalabras("Humahuaca es un lugar copado")')
console.log(contarPalabras("Humahuaca es un lugar copado"))
console.log("\n")


/** 3. Contar vocales en una cadena
Escribe una función que reciba una cadena y cuente el número de vocales. */
function contarVocales(texto) {
  const vocales = ['a', 'e', 'i', 'o', 'u']
  let acumulador = 0
  texto.split('').forEach(letra => {
    if (vocales.includes(letra)) {
      acumulador++
    }
  })
  return acumulador
}
console.log("%c3. Contar vocales en una cadena", 'font-size:1.5rem;color:red;')
console.log('contarVocales("JavaScript")')
console.log(contarVocales("JavaScript"))
console.log("\n")


/** 4. Encontrar el palíndromo
Escribe una función que reciba un string y devuelva true o false si el string es un palíndromo.*/
function esPalindromo(palabra) {
  return palabra === palabra.split('')
    .toReversed()
    .join('')
}
console.log("%c4. Encontrar el palíndromo", 'font-size:1.5rem;color:red;')
console.log('esPalindromo("JavaScript")')
console.log(esPalindromo("JavaScript"))
console.log("\n")
console.log('esPalindromo("neuquen")')
console.log(esPalindromo("neuquen"))
console.log("\n")


/** 5. Crear un programa para convertir la edad de un perro a años humanos
Escribe una función que tome un valor de un usuario, utilizando una ventana emergente prompt y calcule la edad canina,
que equivale a 7 veces la edad humana.
Esta funcion no debe devolver un valor sino mostrar por consola un mensaje como el del ejemplo.
edadCanina(7); // Tu perro tiene 49 años humanos
*/
function edadCanina(mensaje = '') {
  const mensajePorDefecto = "Ingrese la edad real de su perro en años:"
  let anhos = Number(window.prompt(mensaje+mensajePorDefecto))

  if (!isNaN(anhos)) {
    console.log(`Tu perro tiene ${7 * anhos} años humanos`)
    return
  }
  edadCanina(`⚠️Ingrese un número.\n`)
}
console.log("%c5. Edad canina", 'font-size:1.5rem;color:red;')
edadCanina()
console.log("\n")

/** 6. Convertir la primera letra de cada palabra en mayúscula
Escribe una función que reciba una cadena y convierta la primera letra de cada palabra en mayúscula. */

function capitalizarPalabras(texto) {
  return texto.split(' ')
    .map(palabra => palabra[0].toUpperCase() + palabra.substring(1))
    .join(' ')
}
console.log("%c6. Convertir la primera letra de cada palabra en mayúscula", 'font-size:1.5rem;color:red;')
console.log('capitalizarPalabras("hola mundo desde javascript")')
console.log(capitalizarPalabras("hola mundo desde javascript"));
console.log("\n")

/** 7. Generar los primeros N números de la sucesión de Fibonacci
Escribe una función que tome un número n y devuelva los primeros n números de la sucesión de Fibonacci. */


function fibonacci(limite) {
  const resultado = []
  let a = 0, b = 1, c = 1
  for (let i = 2; i <= limite + 1; i++) {
    resultado.push(a)
    c = a + b
    a = b
    b = c
  }
  return resultado
}
console.log("%c7. Generar los primeros N números de la sucesión de Fibonacci", 'font-size:1.5rem;color:red;')
console.log('fibonacci(5)')
console.log(fibonacci(5))
console.log("\n")

/** 8. Lista de Productos */

console.log("%c8. Lista de Productos", 'font-size:1.5rem;color:red;')

const productos = [
  { id: 1, nombre: 'Laptop', precio: 1200, stock: 15, categoria: 'electrónica' },
  { id: 2, nombre: 'Mouse', precio: 25, stock: 50, categoria: 'electrónica' },
  { id: 3, nombre: 'Teclado', precio: 45, stock: 30, categoria: 'electrónica' },
  { id: 4, nombre: 'Monitor', precio: 300, stock: 20, categoria: 'electrónica' },
  { id: 5, nombre: 'Libro', precio: 15, stock: 100, categoria: 'libros' }
];
// 1. Usando forEach: Mostrar en consola cada producto con su nombre y precio
console.log("a. cada producto con su nombre y precio")
productos.forEach(producto => {
  console.log(producto.nombre, producto.precio)
});

// 2. Usando map: Crear un array con solo los nombres de los productos
console.log("b. Un array con solo los nombres")
const nombresProductos = productos.map(producto => producto.nombre)
console.log(nombresProductos)

// 3. Usando filter: Obtener productos electrónicos con stock mayor a 20
console.log("c. Stock mayor a 20")
const productosStockAlto = productos.filter(producto => {
  return producto.stock > 20
})
console.table(productosStockAlto)

// 4. Usando find: Encontrar el producto con id 3
console.log("d. Producto 3")
const productoTres = productos.find(producto => producto.id === 3)
console.table(productoTres)

// 5. Usando reduce: Calcular el valor total del inventario (precio * stock)
console.log("e. Valor total del inventario")
const valorTotal = productos.reduce((total, producto) => {
  return total + producto.precio * producto.stock;
}, 0);
console.info(`El valor total de todos los productos es ${new Intl.NumberFormat("es-AR", { style: "currency", currency: "ARS" }).format(
  valorTotal,
)}`)
console.log("\n")


/** 9. Estudiantes y Calificaciones */
console.log('%c9. Estudiantes y Calificaciones', 'font-size:1.5rem;color:red;')

const estudiantes = [
  { id: 1, nombre: 'Ana', edad: 20, calificaciones: [8, 9, 7, 8] },
  { id: 2, nombre: 'Carlos', edad: 22, calificaciones: [6, 7, 8, 7] },
  { id: 3, nombre: 'María', edad: 21, calificaciones: [9, 9, 8, 10] },
  { id: 4, nombre: 'Juan', edad: 19, calificaciones: [7, 6, 5, 8] }
];
// 1. Usando forEach: Mostrar nombre y edad de cada estudiante
console.log("a. Mostrar nombre y edad de cada estudiante")
estudiantes.forEach(estudiante => console.log(estudiante.nombre, estudiante.edad))
// 2. Usando map: Crear array de objetos con nombre y promedio de calificaciones
console.log("b. Array de objetos con nombre y promedio")
const alumnosYNotas = estudiantes.map(estudiante => {
  return {
    nombre: estudiante.nombre,
    promedio: estudiante.calificaciones.reduce((suma, nota) => {
      return suma + nota
    }, 0) / estudiante.calificaciones.length
  }
})
console.table(alumnosYNotas)
// 3. Usando filter: Obtener estudiantes con promedio mayor a 7.5
console.log("c. Estudiantes con promedio mayor a 7.5")
const alumnosAprobados = alumnosYNotas.filter(alumno => alumno.promedio > 7.5)
console.table(alumnosAprobados)
// 4. Usando find: Encontrar estudiante llamado 'María'
console.log("d. Encontrar estudiante llamado 'María'")
const maria = estudiantes.find(estudiante => estudiante.nombre === 'María')
console.log(maria)
// 5. Usando reduce: Calcular la edad promedio de los estudiantes
console.log("e. Edad promedio")
const edadPromedio = estudiantes.reduce((suma, estudiante) => suma + estudiante.edad, 0) / estudiantes.length
console.log(`La edad promedio de los estudiantes es de ${edadPromedio} años.`)
console.log('\n')

/** 10. Películas */
console.log('%c10. Películas', 'font-size:1.5rem;color:red;')
const peliculas = [
  { id: 1, titulo: 'El Padrino', año: 1972, duracion: 175, genero: 'drama', rating: 9.2 },
  { id: 2, titulo: 'Pulp Fiction', año: 1994, duracion: 154, genero: 'crimen', rating: 8.9 },
  { id: 3, titulo: 'El Señor de los Anillos', año: 2001, duracion: 178, genero: 'fantasía', rating: 8.8 },
  { id: 4, titulo: 'Interestelar', año: 2014, duracion: 169, genero: 'ciencia ficción', rating: 8.6 },
  { id: 5, titulo: 'Parásitos', año: 2019, duracion: 132, genero: 'drama', rating: 8.6 }
];
// 1. Usando forEach: Mostrar título y año de cada película
console.log(`a. Mostrar título y año de cada película`)
peliculas.forEach(pelicula => console.log(pelicula.titulo, pelicula.año))
// 2. Usando map: Crear array de títulos en mayúsculas
console.log(`b. Crear array de títulos en mayúsculas`)
const titulosEnMayusculas = peliculas.map(pelicula => pelicula.titulo.toUpperCase())
console.log(titulosEnMayusculas)
// 3. Usando filter: Obtener películas de drama con rating mayor a 8.5
console.log(`c. películas de drama con rating mayor a 8.5`)
const peliculasBuenas = peliculas.filter(pelicula => pelicula.genero === 'drama' && pelicula.rating > 8.5)
console.table(peliculasBuenas)
// 4. Usando find: Encontrar película estrenada en 2014
console.log(`d. Encontrar película estrenada en 2014`)
const peliculaDelCatorce = peliculas.find(pelicula => pelicula.año === 2014)
console.table(peliculaDelCatorce)
// 5. Usando reduce: Calcular la duración total de todas las películas
console.log(`e. Calcular la duración total de todas las películas`)
const duracionTotal = peliculas.reduce((suma, pelicula) =>  suma + pelicula.duracion, 0)
console.log(`La duración total de las películas es ${duracionTotal} minutos`)