import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { ClientListComponent } from './client-list.component';
import { ClientService } from './client.service';

describe('ClientListComponent', () => {
  let fixture: ComponentFixture<ClientListComponent>;
  let service: jasmine.SpyObj<ClientService>;

  beforeEach(async () => {
    service = jasmine.createSpyObj<ClientService>('ClientService', ['createClient', 'listClients']);
    service.listClients.and.returnValue(of([]));

    await TestBed.configureTestingModule({
      imports: [ClientListComponent],
      providers: [{ provide: ClientService, useValue: service }],
    }).compileComponents();
  });

  function createComponent(): void {
    fixture = TestBed.createComponent(ClientListComponent);
    fixture.detectChanges();
  }

  it('renders client rows when clients are returned', () => {
    service.listClients.and.returnValue(
      of([{ id: '1', name: 'Ana Souza', email: 'ana@example.test' }]),
    );

    createComponent();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.textContent).toContain('Ana Souza');
    expect(compiled.textContent).toContain('ana@example.test');
  });

  it('renders a distinct empty state for an empty response', () => {
    createComponent();

    expect(fixture.nativeElement.textContent).toContain('Nenhum cliente por aqui');
    expect(fixture.nativeElement.querySelector('table')).toBeNull();
  });

  it('renders an error instead of an empty state when loading fails', () => {
    service.listClients.and.returnValue(throwError(() => new Error('offline')));

    createComponent();

    expect(fixture.nativeElement.textContent).toContain('Não foi possível carregar os clientes');
    expect(fixture.nativeElement.textContent).not.toContain('Nenhum cliente por aqui');
  });
});
