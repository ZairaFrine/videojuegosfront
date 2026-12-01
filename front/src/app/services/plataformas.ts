import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })

export class PlataformasService {
    private http = inject(HttpClient);
    private apiUrl = 'http://localhost:3000/api/plataformas';

    // CONSULTAR TODAS LAS PLATAFORMAS en postman o insomnia  GET /api/plataformas
    obtenerPlataformas() {
      return this.http.get<any[]>( this.apiUrl );
    }

    // CONSULTAR UNA PLATAFORMA POR ID  en postman o insomnia  GET /api/plataformas/:id    
    obtenerPlataformaPorId( id: number ) {
        return this.http.get<any>( `${this.apiUrl}/${id}` );
    }


    // CREAR PLATAFORMA  en postman o insomnia  POST /api/plataformas
    crearPlataforma( nombre: string ) {
      return this.http.post(
        this.apiUrl,
        {
          nombre: nombre
        }
      );
    }


    // ACTUALIZAR PLATAFORMA en postman o insomnia  PUT /api/plataformas/:id    
    actualizarPlataforma(
      id: number,
      nombre: string
    ) {
      return this.http.put(
        `${this.apiUrl}/${id}`,
        {
          nombre: nombre
        }
      );
    }


    // DESACTIVAR PLATAFORMA  en postman o insomnia DELETE /api/plataformas/:id
    desactivarPlataforma( id: number )
    { return this.http.delete( `${this.apiUrl}/${id}` ); }

    // ACTIVAR PLATAFORMA  en postman o insomnia PUT /api/plataformas/activar/:id
    activarPlataforma( id: number ) {
      return this.http.put(
        `${this.apiUrl}/activar/${id}`,
        {}
      );
    }

    
    // BUSCAR PLATAFORMA POR NOMBRE  en postman o insomnia GET /api/plataformas/buscar/:nombre
    buscarPlataforma( nombre: string ) {
      return this.http.get<any[]>( `${this.apiUrl}/buscar/${nombre}` );
    }

}