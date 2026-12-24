# n8n-nodes-connectmachine

This is an n8n community node for [ConnectMachine](https://connectmachine.ai). It lets you create, find and update the people you meet, and the networks (labels) and events you keep them in, from your n8n workflows.

[Installation](#installation) · [Operations](#operations) · [Credentials](#credentials) · [Compatibility](#compatibility) · [Resources](#resources)

## Installation

Follow the [installation guide](https://docs.n8n.io/integrations/community-nodes/installation/) in the n8n community nodes documentation. The package name is `n8n-nodes-connectmachine`.

## Operations

**Contact**

- Create: name, network, company, job title, bio, notes, emails and phones
- Get: one contact by ID
- Get Many: list or search contacts, filter by network, sort, with pagination
- Update: change a contact's details; fields you leave out keep their value
- Delete: delete a contact
- Add Events: record the events where you met a contact (new events are created)

**Network**

- Get Many: list your networks with contact counts

The node can also be used as a tool by n8n AI agents.

## Credentials

1. In n8n, create a **ConnectMachine OAuth2 API** credential.
2. Click **Connect my account** and sign in with your ConnectMachine account.

n8n registers itself with ConnectMachine automatically, so there is no key or client ID to copy. Every request runs as the signed-in ConnectMachine user, and n8n renews the sign-in on its own.

## Workflow templates

- [`templates/capture-event-leads-without-duplicates.json`](templates/capture-event-leads-without-duplicates.json): an n8n form for event leads. It looks the person up by email and updates them, or creates them, tagged with the event, so repeat submissions never create duplicates.
- [`templates/chat-with-connectmachine-network.json`](templates/chat-with-connectmachine-network.json): an AI agent you can chat with about the people you've met. It uses n8n's built-in **MCP Client Tool** with the ConnectMachine MCP server (`https://mcp.connectmachine.ai/mcp`), so it works without installing this node. Both templates use n8n's built-in MCP nodes. Import it in n8n (**Workflows → Import from file**) and follow the setup note on the canvas.

## Compatibility

Requires n8n 2.46.1 or later.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [ConnectMachine](https://connectmachine.ai)
- [ConnectMachine docs](https://www.connectmachine.ai/docs/)

## License

[MIT](LICENSE.md)
