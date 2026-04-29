import { NodeConnectionTypes } from 'n8n-workflow';
import type { INodeProperties, INodeType, INodeTypeDescription } from 'n8n-workflow';
import alert from './AlertDescription';
import payment from './PaymentDescription';

const API_URL: string = 'https://api.blaqreports.com/integration/v1';

const resourceProperties: INodeProperties[] = [
  {
    displayName: 'Resource',
    name: 'resource',
    type: 'options',
    default: 'alert',
    noDataExpression: true,
    options: [
      {
        name: 'Alert',
        value: 'alert',
      },
      {
        name: 'Payment',
        value: 'payment',
      },
    ],
  },
];

export class BlaqAnalytics implements INodeType {
  description: INodeTypeDescription = {
    credentials: [
      {
        name: 'blaqAnalyticsApi',
        required: true,
      },
    ],
    defaults: {
      name: 'BLAQ Analytics',
    },
    description: 'BLAQ Analytics API',
    displayName: 'BLAQ Analytics',
    group: ['transform'],
    inputs: [NodeConnectionTypes.Main],
    name: 'blaqAnalytics',
    outputs: [NodeConnectionTypes.Main],
    properties: [
      ...resourceProperties,
      ...alert.properties.operations,
      ...alert.properties.fields,
      ...payment.properties.operations,
      ...payment.properties.fields,
    ],
    requestDefaults: {
      baseURL: API_URL,
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
    },
    subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
    version: 1,
  };
}
