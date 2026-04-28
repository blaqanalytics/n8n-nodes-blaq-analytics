import { NodeConnectionType } from 'n8n-workflow';
import type { INodeProperties, INodeType, INodeTypeDescription } from 'n8n-workflow';
import analytics from './AnalyticsDescription';

const API_URL: string = 'https://api.blaqreports.com/integration/v1';
const resourceProperties: INodeProperties[] = [
  {
    displayName: 'Resource',
    default: 'analytics',
    name: 'resource',
    noDataExpression: true,
    options: [
      {
        name: 'Analytics',
        value: 'analytics',
      },
    ],
    type: 'options',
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
    inputs: [NodeConnectionType.Main],
    name: 'blaqAnalytics',
    outputs: [NodeConnectionType.Main],
    properties: [
      ...resourceProperties,
      ...analytics.properties.operations,
      ...analytics.properties.get,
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
