import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';
import { config } from 'src/config';

@Injectable()
export class BrokerPublisherService {
  constructor(private readonly connection: AmqpConnection) {}

  publish(routingKey: string, message: unknown) {
    return this.connection.publish(
      config.rabbitmq.exchange,
      routingKey,
      message,
      {
        persistent: true,
      },
    );
  }
}
