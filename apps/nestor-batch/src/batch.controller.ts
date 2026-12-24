import { Controller, Get } from '@nestjs/common';
import { BatchService } from './batch.service';

@Controller()
export class BatchController {
	constructor(private readonly nestorBatchService: BatchService) {}

	@Get()
	getHello(): string {
		return this.nestorBatchService.getHello();
	}
}
