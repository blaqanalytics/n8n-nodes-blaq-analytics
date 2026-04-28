import type { ICredentialType, INodeProperties } from 'n8n-workflow';

export class BlaqAnalyticsApi implements ICredentialType {
  displayName = 'BLAQ Analytics API';
  documentationUrl = 'https://docs.blaqreports.com/blaq_analytics';
  name = 'blaqAnalyticsApi';

  properties: INodeProperties[] = [
    {
      default: '',
      description: 'BLAQ Analytics API Access Token',
      displayName: 'Token',
      name: 'token',
      required: true,
      type: 'string',
      typeOptions: {
        password: true,
      },
    },
  ];

  authenticate = {
    properties: {
      headers: {
        Authorization: '=Bearer {{$credentials.token}}',
      },
    },
    type: 'generic' as const,
  };
}
