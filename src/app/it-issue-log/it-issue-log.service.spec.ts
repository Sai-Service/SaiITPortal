import { TestBed } from '@angular/core/testing';

import { ItIssueLogService } from './it-issue-log.service';

describe('ItIssueLogService', () => {
  let service: ItIssueLogService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ItIssueLogService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
