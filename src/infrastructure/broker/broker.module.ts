import { RabbitMQModule } from '@golevelup/nestjs-rabbitmq';
import { Global, Module } from '@nestjs/common';
import { config } from 'src/config';
import { logger } from '../logger/logger.service';
import { BrokerPublisherService, BrokerSubscriberService } from './services';

const { exchange, ...uri } = config.rabbitmq;

@Global()
@Module({
  imports: [
    RabbitMQModule.forRoot({
      uri,
      exchanges: [{ name: exchange, type: 'topic' }],
      logger,
    }),
  ],
  providers: [BrokerPublisherService, BrokerSubscriberService],
  exports: [BrokerPublisherService, BrokerSubscriberService, RabbitMQModule],
})
export class BrokerModule {}
