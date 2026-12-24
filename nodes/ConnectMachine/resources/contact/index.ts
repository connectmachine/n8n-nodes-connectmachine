import type { INodeProperties } from 'n8n-workflow';
import { keepLocation, unwrapData } from '../shared';

const forContact = (operation: string[]) => ({ show: { resource: ['contact'], operation } });

const networkField: INodeProperties = {
	displayName: 'Network Name or ID',
	name: 'networkId',
	type: 'options',
	description:
		'The network (label) the contact belongs to. Choose from the list, or specify an ID using an <a href="https://docs.n8n.io/code/expressions/">expression</a>.',
	typeOptions: {
		loadOptions: {
			routing: {
				request: { method: 'GET', url: '/networks' },
				output: {
					postReceive: [
						unwrapData,
						{
							type: 'setKeyValue',
							properties: { name: '={{$responseItem.name}}', value: '={{$responseItem.id}}' },
						},
						{ type: 'sort', properties: { key: 'name' } },
					],
				},
			},
		},
	},
	default: '',
};

const textField = (displayName: string, name: string, property: string): INodeProperties => ({
	displayName,
	name,
	type: 'string',
	default: '',
	routing: { send: { type: 'body', property } },
});

const detailFields = [
	textField('Company', 'company', 'company'),
	textField('Job Title', 'jobTitle', 'job_title'),
	textField('Bio', 'bio', 'bio'),
	{ ...textField('Notes', 'notes', 'notes'), typeOptions: { rows: 3 } },
];

export const contactDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['contact'] } },
		options: [
			{
				name: 'Add Events',
				value: 'addEvents',
				action: 'Add events to a contact',
				description: 'Record the events where you met a contact',
				routing: {
					request: { method: 'POST', url: '=/contacts/{{ toPathSegment($parameter.contactId) }}/tags' },
				},
			},
			{
				name: 'Create',
				value: 'create',
				action: 'Create a contact',
				description: 'Create a new contact',
				routing: {
					request: { method: 'POST', url: '/contacts', body: { joined_via: 'n8n' } },
					output: { postReceive: [unwrapData] },
				},
			},
			{
				name: 'Delete',
				value: 'delete',
				action: 'Delete a contact',
				description: 'Delete a contact',
				routing: { request: { method: 'DELETE', url: '/contacts' } },
			},
			{
				name: 'Get',
				value: 'get',
				action: 'Get a contact',
				description: 'Get a contact by ID',
				routing: {
					request: { method: 'GET', url: '=/contacts/{{ toPathSegment($parameter.contactId) }}' },
					output: { postReceive: [unwrapData] },
				},
			},
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many contacts',
				description: 'List or search contacts',
				routing: {
					request: { method: 'GET', url: '/contacts', qs: { page: 1 } },
					output: { postReceive: [unwrapData] },
				},
			},
			{
				name: 'Update',
				value: 'update',
				action: 'Update a contact',
				description: "Update a contact's details",
				routing: {
					request: { method: 'PUT', url: '=/contacts/{{ toPathSegment($parameter.contactId) }}' },
					send: { preSend: [keepLocation] },
					output: { postReceive: [unwrapData] },
				},
			},
		],
		default: 'create',
	},

	// Contact ID: in the URL for most operations, in the body for Delete.
	{
		displayName: 'Contact ID',
		name: 'contactId',
		type: 'string',
		required: true,
		default: '',
		description: "The contact's ID, for example from Get Many",
		displayOptions: forContact(['addEvents', 'get', 'update']),
	},
	{
		displayName: 'Contact ID',
		name: 'contactId',
		type: 'string',
		required: true,
		default: '',
		description: "The contact's ID, for example from Get Many",
		displayOptions: forContact(['delete']),
		routing: {
			send: { type: 'body', property: 'contact_ids', value: '={{ [$value] }}' },
		},
	},
	{
		displayName: 'Event Names',
		name: 'eventNames',
		type: 'string',
		required: true,
		default: '',
		placeholder: 'Web Summit 2026, CES 2026',
		description: 'Comma-separated event names. Events that do not exist yet are created.',
		displayOptions: forContact(['addEvents']),
		routing: {
			send: {
				type: 'body',
				property: 'event_names',
				value: '={{ $value.split(",").map(name => name.trim()).filter(Boolean) }}',
			},
		},
	},

	// Create
	{
		displayName: 'First Name',
		name: 'firstName',
		type: 'string',
		required: true,
		default: '',
		displayOptions: forContact(['create']),
		routing: { send: { type: 'body', property: 'first_name' } },
	},
	{
		...networkField,
		required: true,
		displayOptions: forContact(['create']),
		routing: { send: { type: 'body', property: 'network.id' } },
	},
	{
		displayName: 'Additional Fields',
		name: 'additionalFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: forContact(['create']),
		options: [
			...detailFields,
			textField('Last Name', 'lastName', 'last_name'),
			{
				displayName: 'Contact Info',
				name: 'contactInfo',
				type: 'fixedCollection',
				typeOptions: { multipleValues: true },
				default: {},
				options: [
					{
						displayName: 'Email',
						name: 'emails',
						values: [
							{ displayName: 'Email', name: 'value', type: 'string', placeholder: 'name@email.com', default: '' },
							{ displayName: 'Label', name: 'label', type: 'string', default: 'Work' },
						],
					},
					{
						displayName: 'Phone',
						name: 'phones',
						values: [
							{ displayName: 'Phone', name: 'value', type: 'string', default: '' },
							{ displayName: 'Label', name: 'label', type: 'string', default: 'Mobile' },
						],
					},
				],
				routing: {
					send: {
						type: 'body',
						property: 'infos',
						value:
							'={{ [].concat(($value.emails || []).map(e => ({ type: "email", value: e.value, label: e.label || "Work" })), ($value.phones || []).map(p => ({ type: "phone", value: p.value, label: p.label || "Mobile" }))) }}',
					},
				},
			},
		],
	},

	// Update
	{
		displayName: 'Update Fields',
		name: 'updateFields',
		type: 'collection',
		placeholder: 'Add Field',
		default: {},
		displayOptions: forContact(['update']),
		options: [
			...detailFields,
			textField('First Name', 'firstName', 'first_name'),
			textField('Last Name', 'lastName', 'last_name'),
		],
	},

	// Get Many
	{
		displayName: 'Return All',
		name: 'returnAll',
		type: 'boolean',
		default: false,
		description: 'Whether to return all results or only up to a given limit',
		displayOptions: forContact(['getAll']),
		routing: {
			send: { paginate: '={{ $value }}' },
			operations: {
				pagination: {
					type: 'generic',
					properties: {
						continue:
							'={{ $response.body.pagination.current_page < $response.body.pagination.last_page }}',
						request: { qs: { page: '={{ $response.body.pagination.current_page + 1 }}' } },
					},
				},
			},
		},
	},
	{
		displayName: 'Limit',
		name: 'limit',
		type: 'number',
		typeOptions: { minValue: 1, maxValue: 100 },
		default: 50,
		description: 'Max number of results to return',
		displayOptions: { show: { resource: ['contact'], operation: ['getAll'], returnAll: [false] } },
		routing: {
			send: { type: 'query', property: 'limit' },
			output: { maxResults: '={{ $value }}' },
		},
	},
	{
		displayName: 'Filters',
		name: 'filters',
		type: 'collection',
		placeholder: 'Add Filter',
		default: {},
		displayOptions: forContact(['getAll']),
		options: [
			{
				displayName: 'Search',
				name: 'search',
				type: 'string',
				default: '',
				description: 'Matches name, company, job title, email, phone, event and notes',
				routing: { send: { type: 'query', property: 'search_txt' } },
			},
			{
				...networkField,
				routing: { send: { type: 'query', property: 'network_id' } },
			},
			{
				displayName: 'Sort By',
				name: 'sort',
				type: 'options',
				options: [
					{ name: 'Company', value: 'company' },
					{ name: 'Date Added', value: 'created_at' },
					{ name: 'First Name', value: 'first_name' },
					{ name: 'Last Name', value: 'last_name' },
				],
				default: 'created_at',
				routing: { send: { type: 'query', property: 'sort' } },
			},
			{
				displayName: 'Order',
				name: 'order',
				type: 'options',
				options: [
					{ name: 'Ascending', value: 'asc' },
					{ name: 'Descending', value: 'desc' },
				],
				default: 'desc',
				routing: { send: { type: 'query', property: 'order' } },
			},
		],
	},
];
