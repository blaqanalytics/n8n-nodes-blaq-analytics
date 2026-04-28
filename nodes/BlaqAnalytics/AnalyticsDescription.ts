import type { INodeProperties } from 'n8n-workflow';

const displayOptions = {
  get: {
    show: {
      operation: ['get'],
      resource: ['analytics'],
    },
  },
  operation: {
    show: {
      resource: ['analytics'],
    },
  },
};

export const operationProperties: INodeProperties[] = [
  {
    displayName: 'Operation',
    default: 'get',
    displayOptions: displayOptions.operation,
    name: 'operation',
    noDataExpression: true,
    options: [
      {
        action: 'Get analytics',
        description: 'Get Analytics Data',
        name: 'Get Analytics',
        routing: {
          request: {
            method: 'POST',
            url: '/blaq_analytics',
          },
        },
        value: 'get',
      },
    ],
    type: 'options',
  },
];

export const getProperties: INodeProperties[] = [
  {
    displayName: 'Email',
    name: 'email',
    default: '',
    displayOptions: displayOptions.get,
    type: 'string',
    placeholder: 'name@email.com',
    required: true,
    routing: {
      send: {
        type: 'body',
        property: 'email',
      },
    },
  },
  {
    displayName: 'Additional Fields',
    default: {},
    displayOptions: displayOptions.get,
    name: 'additionalFields',
    options: [
      {
        displayName: 'First Name',
        default: '',
        name: 'first_name',
        type: 'string',
        routing: {
          send: {
            type: 'body',
            property: 'first_name',
          },
        },
      },
      {
        displayName: 'Last Name',
        default: '',
        name: 'last_name',
        type: 'string',
        routing: {
          send: {
            type: 'body',
            property: 'last_name',
          },
        },
      },
    ],
    type: 'collection',
  },
];

export default {
  properties: {
    get: getProperties,
    operations: operationProperties,
  },
};
