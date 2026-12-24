import type {
	IExecuteSingleFunctions,
	IHttpRequestOptions,
	IN8nHttpFullResponse,
	INodeExecutionData,
} from 'n8n-workflow';

// Every ConnectMachine response wraps its payload in "data". Lists send
// "data": null when empty, which must become zero items, not one null item.
export async function unwrapData(
	this: IExecuteSingleFunctions,
	_items: INodeExecutionData[],
	response: IN8nHttpFullResponse,
): Promise<INodeExecutionData[]> {
	const data = (response.body as { data?: unknown } | undefined)?.data;
	if (data === null || data === undefined) return [];
	return (Array.isArray(data) ? data : [data]).map((json) => ({ json: json as INodeExecutionData['json'] }));
}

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
