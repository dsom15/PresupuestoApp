export class Categoria {
    private nombre: string;
    private valorAsignado: number;
    private valorGasto: number;

    constructor(nombre: string, valorAsignado: number, valorGasto: number) {
        this.nombre = nombre;
        this.valorAsignado = valorAsignado;
        this.valorGasto = valorGasto;
    }   
    set Nombre(nombre: string) {
        this.nombre = nombre;
    }   

    get Nombre(): string {
        return this.nombre; 
    }
    set ValorAsignado(valorAsignado: number) {
        this.valorAsignado = valorAsignado;
    }
    get ValorAsignado(): number {
        return this.valorAsignado;
    }
    set ValorGasto(valorGasto: number) {
        this.valorGasto = valorGasto;
    }   
    get ValorGasto(): number {
        return this.valorGasto; 
    }


    

    

}
