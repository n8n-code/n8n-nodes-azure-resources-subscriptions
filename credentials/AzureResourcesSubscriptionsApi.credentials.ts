import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureResourcesSubscriptionsApi implements ICredentialType {
        name = 'N8nDevAzureResourcesSubscriptionsApi';

        displayName = 'Azure Resources Subscriptions API';

        icon: Icon = { light: 'file:../nodes/AzureResourcesSubscriptions/azure-resources-subscriptions.png', dark: 'file:../nodes/AzureResourcesSubscriptions/azure-resources-subscriptions.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Resources Subscriptions API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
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


}
