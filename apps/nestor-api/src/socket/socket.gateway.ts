import { Logger } from '@nestjs/common';
import { OnGatewayInit, SubscribeMessage, WebSocketGateway } from '@nestjs/websockets';
import { Server } from 'ws';

@WebSocketGateway({ transports: ['websocket'], secure: false })
export class SocketGateway implements OnGatewayInit {
	private logger: Logger = new Logger('SocketEventsGateway');
	private summeryClient: number = 0;

	public afterInit(server: Server) {
		this.logger.log(`WebSocket Server Initialized total: ${this.summeryClient}`);
	}

	handleConnection(client: WebSocket, ...args: any[]) {
		this.summeryClient++;
		this.logger.log(`== Client connected total: ${this.summeryClient} ==`);
	}

	handleDisconnect(client: WebSocket) {
    	this.summeryClient--;
		this.logger.log(`== Client disconnected left total: ${this.summeryClient} ==`);
	}

	@SubscribeMessage('message')
	public handleMessage(client: WebSocket, payload: any): string {
		return 'Hello world!';
	}
}
