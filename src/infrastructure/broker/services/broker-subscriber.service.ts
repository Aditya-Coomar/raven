import { AmqpConnection } from '@golevelup/nestjs-rabbitmq';
import { Injectable } from '@nestjs/common';
import type { BrokerMessageHandler } from 'src/common/types';
import { config } from 'src/config';

@Injectable()
export class BrokerSubscriberService {
  constructor(private readonly connection: AmqpConnection) {}

  async subscribe(
    queue: string,
    routingKey: string | string[],
    handler: BrokerMessageHandler,
  ) {
    const { consumerTag } = await this.connection.createSubscriber(
      async (message) => {
        await handler(message);
      },
      {
        exchange: config.rabbitmq.exchange,
        routingKey,
        queue,
        queueOptions: { durable: true },
      },
      queue,
    );
    return () => this.connection.cancelConsumer(consumerTag);
  }
}
