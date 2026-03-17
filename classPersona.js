class Persona{
    constructor(nombre, apellido){
        this._nombre = nombre;
        this._apellido = apellido;
    }

    get nombre(){
        return this._nombre;
    }

    set nombre (nombre){
        this._nombre = nombre;
    }

    get apellido(){
        return this._apellido;
    }

    set apellido (apellido){
        this._apellido = apellido;
    }

    //funciones/metodos dentro de clases
    nombreCompleto(){
        return this._nombre + ' ' + this._apellido;
    }
}

//aplicamos herencia con la clase empleado

class Empleado extends Persona{
    constructor(nombre, apellido, departamento){
        super(nombre, apellido); //llamando al constructor del padre
        this._departamento = departamento;
    }

    get departamento(){
        return this._departamento;
    }

    set departamento (departamento){
        this._departamento = departamento;
    }

    //sobreescribiendo el metodo de la clase padre
    //para esto debe tener exactamente el mismo nombre y parametros
    nombreCompleto(){
        return super.nombreCompleto() + ', ' + this._departamento;
    }
}

let persona1 = new Persona('Camila', 'Aragon');

persona1._nombre = 'Juan';
persona1._apellido = 'Mayora';

console.log(persona1);

let empleado1 = new Empleado('Kevin', 'Essayan', 'trabuco');

console.log(empleado1.nombreCompleto());