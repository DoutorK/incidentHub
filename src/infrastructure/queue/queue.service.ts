import { Injectable } from '@nestjs/common';
import { Queue } from 'bull';
import { InjectQueue } from '@nestjs/bull';

@Injectable()
export class QueueService {
  constructor(
    @InjectQueue('logs') private logsQueue: Queue,
    @InjectQueue('processing') private processingQueue: Queue,
    @InjectQueue('detection') private detectionQueue: Queue,
    @InjectQueue('notifications') private notificationsQueue: Queue,
  ) {}

  async addLogJob(data: any) {
    return this.logsQueue.add(data, {
      priority: 10,
    });
  }

  async addProcessingJob(data: any) {
    return this.processingQueue.add(data);
  }

  async addDetectionJob(data: any) {
    return this.detectionQueue.add(data);
  }

  async addNotificationJob(data: any) {
    return this.notificationsQueue.add(data, {
      priority: 5,
    });
  }
}