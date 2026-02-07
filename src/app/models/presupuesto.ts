export class Presupuesto {
 private monto: number;
 private ingreso: boolean;
 private gasto: boolean;
 private mes: number;
 private año: number;
 private estado: string;

constructor(monto: number, ingreso: boolean, gasto: boolean, mes: number, año: number, estado: string) {
    this.monto = monto;
    this.ingreso = ingreso;
    this.gasto = gasto;
    this.mes = mes;
    this.año = año;
    this.estado = estado;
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
set Mes(mes: number) {
    this.mes = mes;
}                   
get Mes(): number {
    return this.mes;
}
set Año(año: number) {
    this.año = año;
}
get Año(): number {
    return this.año;
}
set Estado(estado: string) {
    this.estado = estado;
}
get Estado(): string {
    return this.estado;
}
}