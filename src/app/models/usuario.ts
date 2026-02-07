export class Usuario {
private nombre: string;
private apellido: string;
private correo: string;
private contraseña: string;

constructor(nombre: string, apellido: string, correo: string, contraseña: string) {
    this.nombre = nombre;
    this.apellido = apellido;
    this.correo = correo;
    this.contraseña = contraseña;
}

set Nombre(nombre: string) {
    this.nombre = nombre;
}
get Nombre(): string {
    return this.nombre;
}
set Apellido(apellido: string){
    this.apellido = apellido;
}
get Apellido(): string  {
    return this.apellido;
}
set Correo(correo: string) {
    this.correo = correo;
}   
get Correo(): string {
    return this.correo;
}
set Contraseña(contraseña: string) {
    this.contraseña = contraseña;
}

}

