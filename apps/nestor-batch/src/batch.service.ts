import { Injectable } from '@nestjs/common';

@Injectable()
export class BatchService {
	public getHello(): string {
		return 'Welcome to Nestor BATCH Server!';
	}

	public async batchRollBack(): Promise<void> {
		console.log('batchRollBack');
	}
	public async batchProperties(): Promise<void> {
		console.log('batchProperties');
	}
	public async batchTopAgents(): Promise<void> {
		console.log('batchTopAgents');
	}
}
