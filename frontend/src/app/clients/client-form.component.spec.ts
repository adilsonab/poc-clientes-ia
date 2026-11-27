import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

import { ClientFormComponent } from './client-form.component';
import { ClientService } from './client.service';

describe('ClientFormComponent', () => {
  let fixture: ComponentFixture<ClientFormComponent>;
  let service: jasmine.SpyObj<ClientService>;

  beforeEach(async () => {
    service = jasmine.createSpyObj<ClientService>('ClientService', ['createClient', 'listClients']);
    service.createClient.and.returnValue(
      of({ id: 'client-id', name: 'Ana Souza', email: 'ana@example.test' }),
    );

    await TestBed.configureTestingModule({
      imports: [ClientFormComponent],
      providers: [{ provide: ClientService, useValue: service }],
    }).compileComponents();

    fixture = TestBed.createComponent(ClientFormComponent);
    fixture.detectChanges();
  });

  it('rejects an empty or whitespace-only name without calling the API', () => {
    const component = fixture.componentInstance;

    component.form.controls.name.setValue('');
    component.submit();
    expect(component.form.controls.name.invalid).toBeTrue();

    component.form.controls.name.setValue('   ');
    component.submit();

    expect(component.form.controls.name.invalid).toBeTrue();
    expect(service.createClient).not.toHaveBeenCalled();
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toContain('Informe um nome válido');
  });

  it('submits a trimmed name and shows success only after the API responds', () => {
    const component = fixture.componentInstance;
    component.form.controls.name.setValue('  Ana Souza  ');
    component.form.controls.email.setValue('ana@example.test');

    component.submit();

    expect(service.createClient).toHaveBeenCalledWith({
      name: 'Ana Souza',
      email: 'ana@example.test',
    });
    expect(component.successMessage()).toContain('cadastrado com sucesso');
    expect(component.errorMessage()).toBeNull();
  });

  it('shows an error when the API request fails', () => {
    service.createClient.and.returnValue(throwError(() => new Error('offline')));
    const component = fixture.componentInstance;
    component.form.controls.name.setValue('Ana Souza');

    component.submit();

    expect(component.successMessage()).toBeNull();
    expect(component.errorMessage()).toContain('Não foi possível cadastrar');
  });
});
