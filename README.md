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

1. Sign in at [licenses.connectmachine.ai/mcp/auth](https://licenses.connectmachine.ai/mcp/auth) with your ConnectMachine account and copy your key.
2. In n8n, create a **ConnectMachine API** credential and paste the key into **API Key**.

n8n checks the key when you save the credential. Every request runs as the signed-in ConnectMachine user.

## Compatibility

Requires n8n 2.46.1 or later.

## Resources

- [n8n community nodes documentation](https://docs.n8n.io/integrations/#community-nodes)
- [ConnectMachine](https://connectmachine.ai)
- [ConnectMachine docs](https://www.connectmachine.ai/docs/)

## License

[MIT](LICENSE.md)
