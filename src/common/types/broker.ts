export type BrokerMessageHandler = (message: unknown) => void | Promise<void>;
