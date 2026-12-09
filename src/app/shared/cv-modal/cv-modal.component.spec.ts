import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CvModalComponent } from './cv-modal.component';
import { CvModalService } from '../../core/cv/cv-modal.service';
import { PortfolioI18nService } from '../../core/i18n/portfolio-i18n.service';

describe('CvModalComponent', () => {
  let fixture: ComponentFixture<CvModalComponent>;
  let component: CvModalComponent;
  let cvModal: CvModalService;
  let i18n: PortfolioI18nService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CvModalComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(CvModalComponent);
    component = fixture.componentInstance;
    cvModal = TestBed.inject(CvModalService);
    i18n = TestBed.inject(PortfolioI18nService);
    i18n.setReferenceDate(new Date(2026, 11, 5));
    i18n.setLang('es');
    cvModal.open();
    fixture.detectChanges();
  });

  afterEach(() => {
    cvModal.close();
    i18n.setLang('es');
  });

  it('should render full CV sections (Header, Summary, 4 KPIs, Serdimpre & TMD, 4 projects, 4 skill groups, IUJO education) in ES', () => {
    const el = fixture.nativeElement as HTMLElement;
    const text = el.textContent ?? '';

    expect(text).toContain('NASRI ELIAS ZERBEH MARDO');
    expect(text).toContain(`${i18n.age()} años`);
    expect(text).toContain(`Nivel ${i18n.seniority()}`);
    expect(text).toContain('Fullstack Developer | Especialista en .NET 8+, C# & Angular / Blazor');

    // Summary & 4 KPIs
    expect(el.querySelectorAll('.cv-kpi-box').length).toBe(4);
    expect(text).toContain('-60%');
    expect(text).toContain(`${i18n.years()}+ · ${i18n.seniority()}`);
    expect(text).toContain(String(i18n.projects().length));
    expect(text).toContain('2025');

    // Experience: Serdimpre (5 bullets) + TMD (3 bullets) + computed durations
    const expCards = el.querySelectorAll('.cv-exp-card');
    expect(expCards.length).toBe(2);
    expect(expCards[0].querySelectorAll('li').length).toBe(5);
    expect(expCards[1].querySelectorAll('li').length).toBe(3);
    expect(text).toContain('Serdimpre C.A.');
    expect(text).toContain('Oct 2024 – Jun 2026 · 1 año 9 meses');
    expect(text).toContain('Two Millions Dreams (TMD)');
    expect(text).toContain('Jun 2026 – Nov 2026 · 6 meses');

    // 4 Projects
    const projectCards = el.querySelectorAll('.cv-project-card');
    expect(projectCards.length).toBe(4);
    expect(text).toContain('LEsys');
    expect(text).toContain('Snap360');
    expect(text).toContain('NeoCharge & Novasplay');
    expect(text).toContain('NeoCharge Games');
    expect(text).toContain('www.tecnocats.com/games/');

    // 4 Skill groups + full tech coverage
    const skillGroups = el.querySelectorAll('.cv-skill-group');
    expect(skillGroups.length).toBe(4);
    for (const token of [
      'Core & Arquitectura',
      'Frontend',
      'Data, Caché & Background',
      'Cloud, Infra, Seguridad & IA',
      'Angular',
      'Blazor',
      'MudBlazor',
      'TypeScript',
      'EF Core',
      'LINQ',
      'PostgreSQL',
      'SQL Server',
      'Redis',
      'Hangfire',
      'Docker',
      'VPS Hetzner / Contabo',
      'Cloudflare',
      'SignalR',
      'OAuth2',
      'JWT'
    ]) {
      expect(text).toContain(token);
    }

    // IUJO education & languages
    expect(text).toContain('Instituto Universitario Jesús Obrero (IUJO)');
    expect(text).toContain('Egresado 2025');
    expect(text).toContain('Intermedio B1');
  });

  it('should switch to EN copy and resolve Download PDF link dynamically between ES and EN', () => {
    const el = fixture.nativeElement as HTMLElement;
    const downloadLinkEs = el.querySelector('a.cv-download-btn') as HTMLAnchorElement | null;
    expect(downloadLinkEs).toBeTruthy();
    expect(downloadLinkEs?.getAttribute('href')).toBe('cv/Nasri-Zerbeh-CV-ES.pdf');
    expect(downloadLinkEs?.getAttribute('download')).toBe('Nasri-Zerbeh-CV-ES.pdf');

    i18n.setLang('en');
    fixture.detectChanges();

    const downloadLinkEn = el.querySelector('a.cv-download-btn') as HTMLAnchorElement | null;
    expect(downloadLinkEn?.getAttribute('href')).toBe('cv/Nasri-Zerbeh-CV-EN.pdf');
    expect(downloadLinkEn?.getAttribute('download')).toBe('Nasri-Zerbeh-CV-EN.pdf');

    const text = el.textContent ?? '';
    expect(text).toContain('Professional Summary');
    expect(text).toContain('Work Experience');
    expect(text).toContain('Key Projects');
    expect(text).toContain('Technical Skills');
    expect(text).toContain('Core & Architecture');
    expect(text).toContain('Data, Caching & Background');
    expect(text).toContain('Cloud, Infra, Security & AI');
    expect(text).toContain('Graduated 2025');
    expect(text).toContain('Oct 2024 – Jun 2026 · 1 yr 9 mos');
    expect(text).toContain('Jun 2026 – Nov 2026 · 6 mos');
  });

  it('should contain zero occurrences of Aswager, Telegram, or games.neocharge.app in ES and EN', () => {
    const el = fixture.nativeElement as HTMLElement;

    for (const lang of ['es', 'en'] as const) {
      i18n.setLang(lang);
      fixture.detectChanges();
      const htmlLower = el.innerHTML.toLowerCase();
      const copyLower = JSON.stringify(i18n.copy()).toLowerCase();

      expect(htmlLower).not.toContain('aswager');
      expect(htmlLower).not.toContain('telegram');
      expect(htmlLower).not.toContain('games.neocharge.app');
      expect(copyLower).not.toContain('aswager');
      expect(copyLower).not.toContain('telegram');
      expect(copyLower).not.toContain('games.neocharge.app');
    }
  });

  it('should close on Escape key', () => {
    expect(cvModal.isOpen()).toBeTrue();
    component.onEscape();
    expect(cvModal.isOpen()).toBeFalse();
  });
});
