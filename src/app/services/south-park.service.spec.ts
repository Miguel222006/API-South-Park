import { TestBed } from '@angular/core/testing';

import { SouthParkService } from './south-park.service';

describe('SouthParkService', () => {
  let service: SouthParkService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(SouthParkService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
