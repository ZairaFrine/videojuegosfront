import { Component, OnInit, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { VideojuegosService } from '../../services/videojuegos';
import { CategoriasService } from '../../services/categorias';
import { PlataformasService } from '../../services/plataformas';

@Component({
    selector: 'app-videojuegos',
    imports: [
        ReactiveFormsModule
      ],
    templateUrl: './videojuegos.html',
    styleUrl: './videojuegos.css'
})

export class Videojuegos
    implements OnInit {

    private videojuegosService = inject(VideojuegosService);
    private categoriasService = inject(CategoriasService);
    private plataformasService = inject(PlataformasService);

    videojuegos: any[] = [];
    categorias: any[] = [];
    plataformas: any[] = [];
    categoriasSeleccionadas: number[] = [];
    plataformasSeleccionadas: number[] = [];

    cargando: boolean = true;
    error: string = "";
    mensaje: string = "";

    // null = crear
    // número = editar
    idVideojuegoEditar: number | null = null;

    // FORMULARIOS
    
    formularioVideojuego =
    new FormGroup({
        nombre:
          new FormControl(
            '',
            [
              Validators.required
            ]
          ),
        descripcion: new FormControl( '' ),
        lanzamiento: new FormControl( '' )
    });

    ngOnInit() {
        this.consultarVideojuegos();
        this.consultarCategorias();
        this.consultarPlataformas();
    }

    // CONSULTAR VIDEOJUEGOS    
    consultarVideojuegos() {
      this.cargando = true;
      this.error = "";

      this.videojuegosService
      .obtenerVideojuegos()
      .subscribe({
        next: (datos) => {
          this.videojuegos = datos;
          this.cargando = false;
        },
        error: (error) => {
          console.error( "Error al consultar videojuegos:", error );
          this.error = "No fue posible consultar los videojuegos";
          this.cargando = false;
        }
      });
    }
    
    // CONSULTAR CATEGORÍAS
    consultarCategorias() {
      this.categoriasService
      .obtenerCategorias()
      .subscribe({
        next: (datos) => {
          this.categorias = datos;
        },
        error: (error) => {
          console.error( "Error al consultar categorías:", error );
        }
      });
    }


    // CONSULTAR PLATAFORMAS
    consultarPlataformas() {
      this.plataformasService
      .obtenerPlataformas()
      .subscribe({
        next: (datos) => {
          this.plataformas = datos;
        },
        error: (error) => {
          console.error("Error al consultar plataformas:", error );
        }
      });
    }


    // SELECCIONAR / QUITAR CATEGORÍA
    seleccionarCategoria(
      idCategoria: number,
      seleccionado: boolean
    ) {
      // Si se marcó el checkbox
      if (seleccionado) {
        if (
          !this.categoriasSeleccionadas.includes(idCategoria)
        ) {
          this.categoriasSeleccionadas.push(idCategoria);
        }
      }
      else { // Si se desmarcó
        this.categoriasSeleccionadas =
        this.categoriasSeleccionadas
        .filter(
          id => id !== idCategoria
        );
      }
    }

    // SABER SI UNA CATEGORÍA ESTÁ SELECCIONADA    
    categoriaSeleccionada( idCategoria: number ) {
      return this.categoriasSeleccionadas.includes(idCategoria);
    }



    // SELECCIONAR / QUITAR PLATAFORMA
    seleccionarPlataforma(
        idPlataforma: number,
        seleccionado: boolean
    ) {
        if (seleccionado) {
          if ( !this.plataformasSeleccionadas.includes(idPlataforma) ) {
            this.plataformasSeleccionadas.push(idPlataforma);
          }
        }

        else {
            this.plataformasSeleccionadas =
            this.plataformasSeleccionadas
            .filter(
              id => id !== idPlataforma
            );
        }
    }

    // SI UNA PLATAFORMA ESTÁ SELECCIONADA
    plataformaSeleccionada( idPlataforma: number ) {
      return this.plataformasSeleccionadas.includes(idPlataforma);
    }

    // GUARDAR VIDEOJUEGO
    guardarVideojuego() {

        // Validar formulario
        if ( this.formularioVideojuego.invalid ) {
          this.formularioVideojuego.markAllAsTouched();
          return;
        }

        if ( this.categoriasSeleccionadas.length === 0 ) {
          this.error = "Debe seleccionar al menos una categoría";
          return;
        }

        // Obtener datos del formulario        
        const nombre = this.formularioVideojuego.value.nombre;
        const descripcion = this.formularioVideojuego.value.descripcion || "";
        const lanzamiento = this.formularioVideojuego.value.lanzamiento || "";

        if (!nombre) { return; }

        this.error = "";
        this.mensaje = "";

        
        // CREAR VIDEOJUEGO
        if ( this.idVideojuegoEditar === null ) {
          this.videojuegosService
          .crearVideojuego(
            nombre,
            descripcion,
            lanzamiento,
            this.categoriasSeleccionadas,
            this.plataformasSeleccionadas
          )
          .subscribe({
            next: (respuesta) => {
              console.log( respuesta );
              this.mensaje = "Videojuego creado correctamente";
              this.limpiarFormulario();
              this.consultarVideojuegos();
            },
            error: (error) => {
              console.error( "Error al crear videojuego:", error );
              this.error = "No fue posible crear el videojuego";
            }
          });
          return;
        }

      // ACTUALIZAR VIDEOJUEGO
      this.videojuegosService
      .actualizarVideojuego(
        this.idVideojuegoEditar,
        nombre,
        descripcion,
        lanzamiento,
        this.categoriasSeleccionadas,
        this.plataformasSeleccionadas
      )
      .subscribe({
        next: (respuesta) => {
          console.log( respuesta );
          this.mensaje = "Videojuego actualizado correctamente";
          this.limpiarFormulario();
          this.consultarVideojuegos();
        },
        error: (error) => {
          console.error( "Error al actualizar videojuego:", error );
          this.error = "No fue posible actualizar el videojuego";
        }
      });
    }

    // SELECCIONAR VIDEOJUEGO PARA EDITAR
    editarVideojuego(
        videojuego: any
    ) {
        this.error = "";
        this.mensaje = "";
        // Consultamos el videojuego completo porque necesitamos conocer los IDs de categorías y plataformas.
        this.videojuegosService
        .obtenerVideojuegoPorId(
          videojuego.ID
        )
        .subscribe({
        next: (datos) => {
          this.idVideojuegoEditar = datos.ID;
          
          // Cargar datos básicos
          this.formularioVideojuego
          .patchValue({
            nombre: datos.Nombre,
            descripcion: datos.Descripción,
            lanzamiento: datos.Lanzamiento
          });

          // Cargar relaciones
          this.categoriasSeleccionadas = datos.categoriasIds || [];
          this.plataformasSeleccionadas = datos.plataformasIds || [];
        },
        error: (error) => {
          console.error( "Error al consultar videojuego:", error );
          this.error = "No fue posible cargar el videojuego";
        }
      });
    }

    // LIMPIAR FORMULARIO 
    limpiarFormulario() {
        this.formularioVideojuego .reset();
        this.idVideojuegoEditar = null;
        this.categoriasSeleccionadas = [];
        this.plataformasSeleccionadas = [];
    }

    // DESACTIVAR VIDEOJUEGO en postman o insomnia DELETE /api/videojuegos/:id 
    desactivarVideojuego( id: number ) {
      this.error = "";
      this.mensaje = "";

      this.videojuegosService
      .desactivarVideojuego(id)
      .subscribe({
        next: (respuesta) => {
          console.log( respuesta );
          this.mensaje = "Videojuego desactivado correctamente";
          this.consultarVideojuegos();
        },
        error: (error) => {
          console.error( "Error al desactivar videojuego:", error );
          this.error = "No fue posible desactivar el videojuego";
        }
      });
    }

  // ACTIVAR VIDEOJUEGO en postman o insomnia PUT /api/videojuegos/activar/:id
  activarVideojuego( id: number ) {
    this.error = "";
    this.mensaje = "";

    this.videojuegosService
    .activarVideojuego(id)
    .subscribe({
      next: (respuesta) => {
        console.log( respuesta );
        this.mensaje = "Videojuego activado correctamente";
        this.consultarVideojuegos();
      },
      error: (error) => {
        console.error( "Error al activar videojuego:", error );
        this.error = "No fue posible activar el videojuego";
      }
    });
  }
}