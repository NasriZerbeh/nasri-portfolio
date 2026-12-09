import { Component, HostListener, computed, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CvModalService } from '../../core/cv/cv-modal.service';
import { PortfolioI18nService } from '../../core/i18n/portfolio-i18n.service';

@Component({
  selector: 'app-cv-modal',
  imports: [CommonModule],
  templateUrl: './cv-modal.component.html',
  styleUrl: './cv-modal.component.css'
})
export class CvModalComponent {
  readonly cvModal = inject(CvModalService);
  readonly i18n = inject(PortfolioI18nService);

  readonly downloadPdfPath = computed(() =>
    this.i18n.lang() === 'es' ? 'cv/Nasri-Zerbeh-CV-ES.pdf' : 'cv/Nasri-Zerbeh-CV-EN.pdf'
  );

  readonly downloadPdfFilename = computed(() =>
    this.i18n.lang() === 'es' ? 'Nasri-Zerbeh-CV-ES.pdf' : 'Nasri-Zerbeh-CV-EN.pdf'
  );

  @HostListener('document:keydown.escape')
  onEscape(): void {
    if (this.cvModal.isOpen()) {
      this.cvModal.close();
    }
  }

  printResume(): void {
    if (typeof window !== 'undefined') {
      window.print();
    }
  }
}
