import { Component, inject, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ApiService, ShowItem, ShowCreate } from '../../services/api';

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './catalog.html',
  styleUrls: ['./catalog.css']
})
export class CatalogComponent implements OnInit {
  private api = inject(ApiService);

  catalog: ShowItem[] = [];
  isLoading: boolean = true;

  // Estado del formulario de creación
  showForm: boolean = false;
  isSubmitting: boolean = false;
  errorMessage: string = '';
  successMessage: string = '';

  newShow: ShowCreate = {
    title: '',
    genre: '',
    release_year: new Date().getFullYear(),
    synopsis: ''
  };

  ngOnInit() {
    this.api.getCatalog().subscribe({
      next: (data) => {
        this.catalog = data;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('Error cargando el catálogo completo:', err);
        this.isLoading = false;
      }
    });
  }

  toggleForm() {
    this.showForm = !this.showForm;
    this.errorMessage = '';
    this.successMessage = '';
  }

  onSubmit() {
    if (this.isSubmitting) return;

    this.isSubmitting = true;
    this.errorMessage = '';
    this.successMessage = '';

    this.api.createShow(this.newShow).subscribe({
      next: (createdShow) => {
        // Añadimos la serie y mantenemos el orden alfabético
        this.catalog = [...this.catalog, createdShow].sort((a, b) =>
          a.title.localeCompare(b.title)
        );
        this.isSubmitting = false;
        this.showForm = false;
        this.successMessage = `✅ "${createdShow.title}" vectorizada y guardada en Azure SQL.`;

        // Limpiamos el formulario
        this.newShow = {
          title: '',
          genre: '',
          release_year: new Date().getFullYear(),
          synopsis: ''
        };
      },
      error: (err) => {
        console.error('Error creando la serie:', err);
        this.errorMessage = err.error?.detail || 'Error al guardar la serie. Revisa los datos.';
        this.isSubmitting = false;
      }
    });
  }
}