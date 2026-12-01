import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { PlataformasService } from '../../services/plataformas';

@Component({
    selector: 'app-plataformas',
    imports: [ ReactiveFormsModule ],
    templateUrl: './plataformas.html',
    styleUrl: './plataformas.css'
})
export class Plataformas
  implements OnInit {
  private plataformasService = inject(PlataformasService);

  plataformas: any[] = [];
  cargando: boolean = true;
  error: string = "";
  mensaje: string = "";
  idPlataformaEditar: number | null = null;

  // FORMULARIO
  formularioPlataforma =
    new FormGroup({
    nombre:
      new FormControl(
        '',
        [
          Validators.required
        ]
      )
  });


  // INICIO DEL COMPONENTE
  ngOnInit() { this.consultarPlataformas(); }

  // CONSULTAR PLATAFORMAS
  consultarPlataformas() {
    this.cargando = true;
    this.error = "";
    this.plataformasService
    .obtenerPlataformas()
    .subscribe({
      next: (datos) => {
        this.plataformas = datos;
        this.cargando = false;
      },
      error: (error) => {
        console.error( "Error al consultar plataformas:", error );
        this.error = "No fue posible consultar las plataformas";
        this.cargando = false;
      }
    });
  }

  guardarPlataforma() {
    if ( this.formularioPlataforma.invalid ) {
      this.formularioPlataforma.markAllAsTouched();
      return;
    }

    const nombre = this.formularioPlataforma.value.nombre;
    if (!nombre) { return; }
    this.error = "";
    this.mensaje = "";

    // CREAR PLATAFORMA        
    if ( this.idPlataformaEditar === null ) {
      this.plataformasService
      .crearPlataforma(nombre)
      .subscribe({
        next: (respuesta) => {
          console.log( respuesta );
          this.mensaje = "Plataforma creada correctamente";
          this.formularioPlataforma.reset();
          this.consultarPlataformas();
        },
        error: (error) => {
          console.error( "Error al crear plataforma:", error );
          this.error = "No fue posible crear la plataforma";
        }
      });
      return;
    }

    // ACTUALIZAR PLATAFORMA
    this.plataformasService
    .actualizarPlataforma(
        this.idPlataformaEditar, nombre
    )
    .subscribe({
      next: (respuesta) => {
        console.log( respuesta );
        this.mensaje = "Plataforma actualizada correctamente";
        this.formularioPlataforma .reset();
        this.idPlataformaEditar = null;
        this.consultarPlataformas();
      },
      error: (error) => {
        console.error( "Error al actualizar plataforma:", error );
        this.error = "No fue posible actualizar la plataforma";
      }
    });
  }


  // SELECCIONAR PLATAFORMA PARA EDITAR
  editarPlataforma( plataforma: any ) {
    this.error = "";
    this.mensaje = "";
    this.idPlataformaEditar = plataforma.idPlat;
    this.formularioPlataforma
    .controls
    .nombre
    .setValue( plataforma.nmPlat );
  }


  // DESACTIVAR PLATAFORMA en postman o insomnia  DELETE /api/plataformas/:id
  desactivarPlataforma( id: number ) {
    this.error = "";
    this.mensaje = "";
    this.plataformasService
    .desactivarPlataforma(id)
    .subscribe({
      next: (respuesta) => {
        console.log( respuesta );
        this.mensaje = "Plataforma desactivada correctamente";
        this.consultarPlataformas();
      },
      error: (error) => {
        console.error( "Error al desactivar plataforma:", error );
        this.error = "No fue posible desactivar la plataforma";
      }
    });
  }


  // ACTIVAR PLATAFORMA  en postman o insomnia  PUT /api/plataformas/activar/:id
  activarPlataforma( id: number ) {
    this.error = "";
    this.mensaje = "";
    this.plataformasService
    .activarPlataforma(id)
    .subscribe({
      next: (respuesta) => {
        console.log( respuesta );
        this.mensaje = "Plataforma activada correctamente";
        this.consultarPlataformas();
      },
      error: (error) => {
        console.error( "Error al activar plataforma:", error );
        this.error = "No fue posible activar la plataforma";
      }
    });
  }
}