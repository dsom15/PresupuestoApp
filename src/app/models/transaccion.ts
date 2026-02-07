export class Transaccion {
    private monto: number;
    private ingreso: boolean;
    private gasto: boolean;
    private categoria: string;
    private fecha: Date;
    private descripcion: string;

    constructor(monto: number, ingreso: boolean, gasto: boolean, categoria: string, fecha: Date, descripcion: string) {
    this.monto = monto;
    this.ingreso = ingreso;
    this.gasto = gasto;
    this.categoria = categoria;
    this.fecha = fecha;
    this.descripcion = descripcion;
    }
    set Monto(monto: number) {
        this.monto = monto;
    }   
    get Monto(): number {
        return this.monto;
    }

    set Ingreso(ingreso: boolean) {
        this.ingreso = ingreso;
    }
    get Ingreso(): boolean {
        return this.ingreso;
    }

    set Gasto(gasto: boolean) {
        this.gasto = gasto;
    }
    get Gasto(): boolean {
        return this.gasto;
    }

    set Categoria(categoria: string) {
        this.categoria = categoria;
    }
    get Categoria(): string {
        return this.categoria;
    }

    set Fecha(fecha: Date) {
        this.fecha = fecha;
    }
    get Fecha(): Date {
        return this.fecha;
    }

    set Descripcion(descripcion: string) {
        this.descripcion = descripcion;
    }
    get Descripcion(): string {
        return this.descripcion;
    }




}   
