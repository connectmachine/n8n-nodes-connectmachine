import type {
	IAuthenticateGeneric,
	ICredentialTestRequest,
	ICredentialType,
	INodeProperties,
} from 'n8n-workflow';

export class ConnectMachineApi implements ICredentialType {
	name = 'connectMachineApi';

	displayName = 'ConnectMachine API';

	icon = 'file:../nodes/ConnectMachine/connectmachine.svg' as const;

	documentationUrl =
		'https://github.com/connectmachine/n8n-nodes-connectmachine?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'API Key',
			name: 'apiKey',
			type: 'string',
			typeOptions: { password: true },
			required: true,
			default: '',
			description:
				'Your ConnectMachine key. Sign in at https://licenses.connectmachine.ai/mcp/auth to generate one.',
		},
	];

	authenticate: IAuthenticateGeneric = {
		type: 'generic',
		properties: {
			headers: {
				Authorization: '=Bearer {{$credentials.apiKey}}',
			},
		},
	};

	test: ICredentialTestRequest = {
		request: {
			baseURL: 'https://api.connectmachine.ai/api/v1',
			url: '/users/me',
		},
	};
}
