import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-home',
  templateUrl: './home.page.html',
  styleUrls: ['./home.page.scss'],
  standalone: true,
  imports: [IonicModule,FormsModule,CommonModule] // 👈 Aquí es donde debes añadir FormsModule
})
export class HomePage {
  nuevaTarea: string = '';
  
  tareas = [
    { descripcion: 'Estudiar Ionic', completada: false },
    { descripcion: 'Hacer ejercicio', completada: false },
    { descripcion: 'Leer 10 páginas', completada: false }
  ];

  agregarTarea() {
    if (this.nuevaTarea.trim().length === 0) return;

    this.tareas.push({
      descripcion: this.nuevaTarea,
      completada: false
    });
    this.nuevaTarea = '';
  }

  marcarComoCompletada(index: number) {
    this.tareas[index].completada = !this.tareas[index].completada;
  }

  eliminarTarea(index: number) {
    this.tareas.splice(index, 1);
  }
}
