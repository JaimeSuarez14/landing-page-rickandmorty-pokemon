import { TestBed } from '@angular/core/testing';

import { PokeServices } from './poke-services';

describe('PokeServices', () => {
  let service: PokeServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PokeServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
