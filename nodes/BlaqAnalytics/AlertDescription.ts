import type { INodeProperties } from 'n8n-workflow';

const displayOptions = {
  operation: {
    show: { resource: ['alert'] },
  },
  getMany: {
    show: { resource: ['alert'], operation: ['getMany'] },
  },
  get: {
    show: { resource: ['alert'], operation: ['get'] },
  },
  update: {
    show: { resource: ['alert'], operation: ['update'] },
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
        action: 'Get many alerts',
        description: 'Retrieve a list of alerts',
        routing: {
          request: {
            method: 'GET',
            url: '/alerts',
          },
        },
      },
      {
        name: 'Get',
        value: 'get',
        action: 'Get an alert',
        description: 'Retrieve an alert by ID',
        routing: {
          request: {
            method: 'GET',
            url: '=/alerts/{{$parameter.alertId}}',
          },
        },
      },
      {
        name: 'Update',
        value: 'update',
        action: 'Update an alert',
        description: 'Update an alert by ID',
        routing: {
          request: {
            method: 'PUT',
            url: '=/alerts/{{$parameter.alertId}}',
          },
        },
      },
    ],
  },
];

export const fieldProperties: INodeProperties[] = [
  {
    displayName: 'Alert ID',
    name: 'alertId',
    type: 'string',
    default: '',
    required: true,
    displayOptions: displayOptions.get,
    description: 'The ID of the alert to retrieve',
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
  {
    displayName: 'Alert ID',
    name: 'alertId',
    type: 'string',
    default: '',
    required: true,
    displayOptions: displayOptions.update,
    description: 'The ID of the alert to update',
  },
  {
    displayName: 'Update Fields',
    name: 'updateFields',
    type: 'collection',
    placeholder: 'Add Field',
    default: {},
    displayOptions: displayOptions.update,
    options: [
      {
        displayName: 'Alert Response ID',
        name: 'alert_response_id',
        type: 'number',
        default: '',
        routing: {
          send: { type: 'body', property: 'alert_response_id' },
        },
      },
      {
        displayName: 'Refund Status',
        name: 'refund_status',
        type: 'string',
        default: '',
        routing: {
          send: { type: 'body', property: 'refund_status' },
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
