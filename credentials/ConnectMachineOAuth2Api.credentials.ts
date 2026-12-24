import type { ICredentialType, INodeProperties } from 'n8n-workflow';

// Signs in through the ConnectMachine MCP server's OAuth. n8n registers itself
// (dynamic client registration) and uses PKCE, so there is no key or client ID to paste.
export class ConnectMachineOAuth2Api implements ICredentialType {
	name = 'connectMachineOAuth2Api';

	extends = ['oAuth2Api'];

	displayName = 'ConnectMachine OAuth2 API';

	icon = 'file:../nodes/ConnectMachine/connectmachine.svg' as const;

	documentationUrl =
		'https://github.com/connectmachine/n8n-nodes-connectmachine?tab=readme-ov-file#credentials';

	properties: INodeProperties[] = [
		{
			displayName: 'Use Dynamic Client Registration',
			name: 'useDynamicClientRegistration',
			type: 'hidden',
			default: true,
		},
		{
			displayName: 'Server URL',
			name: 'serverUrl',
			type: 'hidden',
			default: 'https://mcp.connectmachine.ai/mcp',
		},
		{
			displayName: 'Scope',
			name: 'scope',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Auth URI Query Parameters',
			name: 'authQueryParameters',
			type: 'hidden',
			default: '',
		},
		{
			displayName: 'Authentication',
			name: 'authentication',
			type: 'hidden',
			default: 'body',
		},
	];
}
