import type { INodeProperties } from 'n8n-workflow';
import { unwrapData } from '../shared';

export const networkDescription: INodeProperties[] = [
	{
		displayName: 'Operation',
		name: 'operation',
		type: 'options',
		noDataExpression: true,
		displayOptions: { show: { resource: ['network'] } },
		options: [
			{
				name: 'Get Many',
				value: 'getAll',
				action: 'Get many networks',
				description: 'List your networks (labels) with contact counts',
				routing: {
					request: { method: 'GET', url: '/networks' },
					output: { postReceive: [unwrapData] },
				},
			},
		],
		default: 'getAll',
	},
];
