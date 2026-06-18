import { Test, TestingModule } from '@nestjs/testing';
import { WaterLogsController } from './water-logs.controller';

describe('WaterLogsController', () => {
  let controller: WaterLogsController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [WaterLogsController],
    }).compile();

    controller = module.get<WaterLogsController>(WaterLogsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
