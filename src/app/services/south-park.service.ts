import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Character {
  id: number;
  name: string;
  age: string;
  sex: string;
  hair_color: string;
  occupation: string;
  grade: string;
  religion: string;
  voice_actor: string;
  episodes: string[];
}

@Injectable({
  providedIn: 'root'
})
export class SouthParkService {
  private apiUrl = 'https://spapi.dev/api';

  constructor(private http: HttpClient) { }

  // Obtener todos los personajes
  getCharacters(page: number = 1): Observable<any> {
    return this.http.get(`${this.apiUrl}/characters?page=${page}`);
  }

  // Obtener un personaje específico
  getCharacterById(id: number): Observable<Character> {
    return this.http.get<Character>(`${this.apiUrl}/characters/${id}`);
  }

  // Buscar personajes por nombre
  searchCharacters(search: string): Observable<any> {
    return this.http.get(`${this.apiUrl}/characters?search=${search}`);
  }
}