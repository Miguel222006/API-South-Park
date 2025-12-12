import { Component, OnInit } from '@angular/core';
import { SouthParkService, Character } from '../../services/south-park.service';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-characters',
  templateUrl: './characters.component.html',
  styleUrls: ['./characters.component.scss']
})
export class CharactersComponent implements OnInit {
  characters: Character[] = [];
  loading: boolean = false;
  error: string = '';
  currentPage: number = 1;
  totalPages: number = 1;
  searchTerm: string = '';
  username: string = '';

  constructor(
    private southParkService: SouthParkService,
    private authService: AuthService
  ) {}

  ngOnInit(): void {
    this.username = this.authService.getUsername() || 'Usuario';
    this.loadCharacters();
  }

  loadCharacters(): void {
    this.loading = true;
    this.error = '';

    this.southParkService.getCharacters(this.currentPage).subscribe({
      next: (response) => {
        this.characters = response.data;
        this.totalPages = response.links?.last 
          ? parseInt(response.links.last.split('page=')[1]) 
          : 1;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error al cargar los personajes. Intenta de nuevo.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  searchCharacters(): void {
    if (!this.searchTerm.trim()) {
      this.loadCharacters();
      return;
    }

    this.loading = true;
    this.error = '';

    this.southParkService.searchCharacters(this.searchTerm).subscribe({
      next: (response) => {
        this.characters = response.data;
        this.loading = false;
      },
      error: (err) => {
        this.error = 'Error en la búsqueda. Intenta de nuevo.';
        this.loading = false;
        console.error('Error:', err);
      }
    });
  }

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
      this.loadCharacters();
    }
  }

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
      this.loadCharacters();
    }
  }

  logout(): void {
    this.authService.logout();
  }
}