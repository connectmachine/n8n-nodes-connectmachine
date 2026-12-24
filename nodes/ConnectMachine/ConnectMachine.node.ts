import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';
import { contactDescription } from './resources/contact';
import { networkDescription } from './resources/network';

export class ConnectMachine implements INodeType {
	description: INodeTypeDescription = {
		displayName: 'ConnectMachine',
		name: 'connectMachine',
		icon: { light: 'file:connectmachine.svg', dark: 'file:connectmachine.dark.svg' },
		group: ['transform'],
		version: 1,
		subtitle: '={{$parameter["operation"] + ": " + $parameter["resource"]}}',
		description: 'Create, find and update the contacts you meet in ConnectMachine',
		defaults: {
			name: 'ConnectMachine',
		},
		usableAsTool: true,
		inputs: [NodeConnectionTypes.Main],
		outputs: [NodeConnectionTypes.Main],
		credentials: [{ name: 'connectMachineOAuth2Api', required: true }],
		requestDefaults: {
			baseURL: 'https://api.connectmachine.ai/api/v1',
			headers: {
				Accept: 'application/json',
				'Content-Type': 'application/json',
			},
		},
		properties: [
			{
				displayName: 'Resource',
				name: 'resource',
				type: 'options',
				noDataExpression: true,
				options: [
					{ name: 'Contact', value: 'contact' },
					{ name: 'Network', value: 'network' },
				],
				default: 'contact',
			},
			...contactDescription,
			...networkDescription,
		],
	};
}
