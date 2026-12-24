import type { IExecuteSingleFunctions, IHttpRequestOptions, IPostReceiveRootProperty } from 'n8n-workflow';

// Every ConnectMachine response wraps its payload in "data".
export const unwrapData: IPostReceiveRootProperty = {
	type: 'rootProperty',
	properties: { property: 'data' },
};

// The update endpoint clears location fields that aren't sent, so send the current ones back.
export async function keepLocation(
	this: IExecuteSingleFunctions,
	requestOptions: IHttpRequestOptions,
): Promise<IHttpRequestOptions> {
	const contactId = this.getNodeParameter('contactId') as string;
	const current = (await this.helpers.httpRequestWithAuthentication.call(this, 'connectMachineOAuth2Api', {
		method: 'GET',
		baseURL: 'https://api.connectmachine.ai/api/v1',
		url: `/contacts/${encodeURIComponent(contactId)}`,
		json: true,
	})) as { data?: { location?: unknown; meeting_location?: unknown } };
	const body = (requestOptions.body ?? {}) as Record<string, unknown>;
	if (current.data?.location != null) body.location = current.data.location;
	if (current.data?.meeting_location != null) body.meeting_location = current.data.meeting_location;
	requestOptions.body = body;
	return requestOptions;
}
