import type { INodeProperties } from 'n8n-workflow';

const displayOptions = {
  operation: {
    show: { resource: ['payment'] },
  },
  getMany: {
    show: { resource: ['payment'], operation: ['getMany'] },
  },
  get: {
    show: { resource: ['payment'], operation: ['get'] },
  },
};

export const operationProperties: INodeProperties[] = [
  {
    displayName: 'Operation',
    name: 'operation',
    type: 'options',
    default: 'getMany',
    noDataExpression: true,
    displayOptions: displayOptions.operation,
    options: [
      {
        name: 'Get Many',
        value: 'getMany',
        action: 'Get many payments',
        description: 'Retrieve a list of payments',
        routing: {
          request: {
            method: 'GET',
            url: '/payments',
          },
        },
      },
      {
        name: 'Get',
        value: 'get',
        action: 'Get a payment',
        description: 'Retrieve a payment by ID',
        routing: {
          request: {
            method: 'GET',
            url: '=/payments/{{$parameter.paymentId}}',
          },
        },
      },
    ],
  },
];

export const fieldProperties: INodeProperties[] = [
  {
    displayName: 'Payment ID',
    name: 'paymentId',
    type: 'string',
    default: '',
    required: true,
    displayOptions: displayOptions.get,
    description: 'The ID of the payment to retrieve',
  },
  {
    displayName: 'Filters',
    name: 'filters',
    type: 'collection',
    placeholder: 'Add Filter',
    default: {},
    displayOptions: displayOptions.getMany,
    options: [
      {
        displayName: 'Start',
        name: '_start',
        type: 'number',
        default: 0,
        description: 'Starting record number for pagination',
        routing: {
          send: { type: 'query', property: '_start' },
        },
      },
      {
        displayName: 'End',
        name: '_end',
        type: 'number',
        default: 100,
        description: 'Ending record number for pagination',
        routing: {
          send: { type: 'query', property: '_end' },
        },
      },
      {
        displayName: 'Sort By',
        name: '_sort',
        type: 'string',
        default: '',
        description: 'Column to sort by',
        routing: {
          send: { type: 'query', property: '_sort' },
        },
      },
      {
        displayName: 'Sort Direction',
        name: '_order',
        type: 'options',
        default: 'ASC',
        options: [
          { name: 'Ascending', value: 'ASC' },
          { name: 'Descending', value: 'DESC' },
        ],
        routing: {
          send: { type: 'query', property: '_order' },
        },
      },
    ],
  },
];

export default {
  properties: {
    operations: operationProperties,
    fields: fieldProperties,
  },
};
