import { TestBed } from '@angular/core/testing';
import { of } from 'rxjs';

import { App } from './app';
import { ClientService } from './clients/client.service';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [
        {
          provide: ClientService,
          useValue: {
            createClient: () => of({ id: '1', name: 'Ana', email: null }),
            listClients: () => of([]),
          },
        },
      ],
    }).compileComponents();
  });

  it('should render the customer registration and list sections', () => {
    const fixture = TestBed.createComponent(App);
    fixture.detectChanges();

    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Seus clientes');
    expect(compiled.querySelector('app-client-form')).toBeTruthy();
    expect(compiled.querySelector('app-client-list')).toBeTruthy();
  });
});
