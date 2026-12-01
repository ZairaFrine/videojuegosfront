import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })

export class VideojuegosService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/api/videojuegos';

    // CONSULTAR TODOS LOS VIDEOJUEGOS en postman o insomnia GET /api/videojuegos
    obtenerVideojuegos() {
      return this.http.get<any[]>( this.apiUrl );
    }

    // CONSULTAR VIDEOJUEGO POR ID en postman o insomnia GET /api/videojuegos/:id
    obtenerVideojuegoPorId( id: number ) {
      return this.http.get<any>( `${this.apiUrl}/${id}` );
    }

    // CREAR VIDEOJUEGO en postman o insomniaPOST /api/videojuegos
    /* {
      "nombre": "Elden Ring",
      "descripcion": "RPG de acción",
      "lanzamiento": "2022-02-25",
      "categorias": [1, 3],
      "plataformas": [1, 2, 4]
    } */
    crearVideojuego(
      nombre: string,
      descripcion: string,
      lanzamiento: string,
      categorias: number[],
      plataformas: number[]
    ) {
      return this.http.post(
        this.apiUrl,
        {
          nombre: nombre,
          descripcion: descripcion,
          lanzamiento: lanzamiento,
          categorias: categorias,
          plataformas: plataformas
        }
      );
    }

    // ACTUALIZAR VIDEOJUEGO en postman o insomnia PUT /api/videojuegos/:id
    actualizarVideojuego(
      id: number,
      nombre: string,
      descripcion: string,
      lanzamiento: string,
      categorias: number[],
      plataformas: number[]
    ) {
      return this.http.put(
        `${this.apiUrl}/${id}`,
        {
          nombre: nombre,
          descripcion: descripcion,
          lanzamiento: lanzamiento,
          categorias: categorias,
          plataformas: plataformas
        }
      );
    }

    // DESACTIVAR VIDEOJUEGO en postman o insomnia DELETE /api/videojuegos/:id
    desactivarVideojuego( id: number ) {
      return this.http.delete( `${this.apiUrl}/${id}` );
    }


    // ACTIVAR VIDEOJUEGO en postman o insomnia PUT /api/videojuegos/activar/:id
    activarVideojuego( id: number ) {
      return this.http.put(
        `${this.apiUrl}/activar/${id}`,
        {}
      );
    }

    // BUSCAR VIDEOJUEGO POR NOMBRE en postman o insomnia POST /api/videojuegos/buscarNm
    buscarVideojuego( nombre: string ) {
      return this.http.post<any[]>(
        `${this.apiUrl}/buscarNm`,
        {
          nombre: nombre
        }
      );
    }
}