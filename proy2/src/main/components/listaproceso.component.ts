// src/main/components/listaproceso.component.ts

import { Component, OnInit } from '@angular/core';
import { Proceso } from '../models/Proceso';
// Importa tu servicio de procesos aquí, por ahora lo simularemos.
// import { ProcesoService } from '../services/proceso.service';

@Component({
  selector: 'app-listaproceso', // Este selector usarás en app.component.html
  templateUrl: './listaproceso.component.html',
  styleUrls: ['./listaproceso.component.css'] // Si existe un archivo CSS
})
export class ListaprocesoComponent implements OnInit {

  // Lista original de procesos
  procesos: Proceso[] = [];
  // Lista de procesos filtrados/mostrados
  procesosFiltrados: Proceso[] = [];

  // Variables para búsqueda y filtro
  filtroTexto: string = '';
  filtroEstado: string = 'todos'; // 'todos', 'borrador', 'publicado', 'inactivo'
  filtroCategoria: string = 'todos'; // Para categorías específicas

  constructor(
    // Inyectar el servicio aquí: private procesoService: ProcesoService
  ) { }

  ngOnInit(): void {
    // 1. Obtener la lista de procesos al cargar el componente (HU-07)
    this.obtenerProcesos();
  }

  // Simulación de obtención de datos
  obtenerProcesos(): void {
    // Aquí iría la llamada al servicio: this.procesoService.getAllProcesos().subscribe(data => { ... });
    
    // Datos de ejemplo para la lista:
    this.procesos = [
      { idProceso: "1", nombre: 'Incorporación de Empleado', descripcion: 'Flujo para la contratación de nuevo personal.', categoria: 'Recursos Humanos', estado: 'publicado', idEmpresa: "1" },
      { idProceso: "2", nombre: 'Cierre Contable Mensual', descripcion: 'Pasos para el cierre de libros al final de mes.', categoria: 'Finanzas', estado: 'borrador', idEmpresa: "1" },
      { idProceso: "3", nombre: 'Gestión de Quejas y Reclamos', descripcion: 'Flujo de atención al cliente para PQR.', categoria: 'Servicio al Cliente', estado: 'publicado', idEmpresa: "1" },
      { idProceso: "4", nombre: 'Proceso Eliminado de Prueba', descripcion: 'Este proceso está inactivo.', categoria: 'Pruebas', estado: 'inactivo', idEmpresa: "1" },
    ];

    // Inicializar la lista filtrada con todos los procesos
    this.aplicarFiltros();
  }

  // 2. Método para aplicar la lógica de búsqueda y filtro (HU-07 Criterio)
  aplicarFiltros(): void {
    let listaTemporal = this.procesos;

    // Filtrar por estado (HU-07)
    if (this.filtroEstado !== 'todos') {
      listaTemporal = listaTemporal.filter(p => p.estado === this.filtroEstado);
    }

    // Filtrar por categoría (HU-07)
    if (this.filtroCategoria !== 'todos') {
      listaTemporal = listaTemporal.filter(p => p.categoria === this.filtroCategoria);
    }

    // Búsqueda por texto (nombre o descripción) (HU-07)
    if (this.filtroTexto) {
      const textoLower = this.filtroTexto.toLowerCase();
      listaTemporal = listaTemporal.filter(p => 
        p.nombre.toLowerCase().includes(textoLower) || 
        p.descripcion.toLowerCase().includes(textoLower)
      );
    }

    this.procesosFiltrados = listaTemporal;
  }
  
  // 3. Método para manejar la creación de un nuevo proceso
  // Por ahora, solo simula el requisito de actualización al crear (Ver imagen)
  crearNuevoProceso(): void {
    // Lógica para abrir el formulario o navegar a la vista de creación.
    // **Importante:** Una vez creado, debes llamar a this.obtenerProcesos() para actualizar la lista.
    console.log('Navegar a la pantalla de creación de proceso (HU-04)');
  }
}