import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureResourcesSubscriptions implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Resources Subscriptions',
                name: 'N8nDevAzureResourcesSubscriptions',
                icon: { light: 'file:./azure-resources-subscriptions.png', dark: 'file:./azure-resources-subscriptions.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Subscriptions contain resource groups and resources. These operations retrieve subscription and tenant information. A tenant is an Azure AD instance.',
                defaults: { name: 'Azure Resources Subscriptions' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureResourcesSubscriptionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
