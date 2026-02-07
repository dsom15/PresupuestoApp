export class Reporte {
    private gastosPorTitulo: any[];
    private fechaReporte: Date;
    private descripcion: string;

    constructor(gastosPorTitulo: any[], fechaReporte: Date, descripcion: string) {
        this.gastosPorTitulo = gastosPorTitulo;
        this.fechaReporte = fechaReporte;
        this.descripcion = descripcion;
    }

    get GastosPorTitulo(): any[] {
        return this.gastosPorTitulo;
    }

    get FechaReporte(): Date {
        return this.fechaReporte;
    }

    get Descripcion(): string {
        return this.descripcion;
    }
}