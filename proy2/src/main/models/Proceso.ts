export class Proceso{
    constructor(
        public idProceso: string,
        public nombre: string,
        public descripcion: string,
        public categoria: string,
        public estado: string,
        public idEmpresa: string
    ){}
}