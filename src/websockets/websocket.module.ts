import { Module } from "@nestjs/common";
import { WebSocketGateway } from "@nestjs/websockets";
import { WebsocketGateway } from "./websocket.gateway";

@Module({
    imports: [],
  providers: [WebsocketGateway],
})
export class GatewayModule {}