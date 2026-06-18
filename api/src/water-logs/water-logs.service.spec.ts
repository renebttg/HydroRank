import { Test, TestingModule } from '@nestjs/testing';
import { WaterLogsService } from './water-logs.service';

describe('WaterLogsService', () => {
  let service: WaterLogsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [WaterLogsService],
    }).compile();

    service = module.get<WaterLogsService>(WaterLogsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
