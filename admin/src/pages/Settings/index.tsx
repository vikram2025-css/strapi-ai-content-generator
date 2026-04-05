import React from 'react';
import {
  Main,
  Box,
  TextInput,
  Textarea,
  Button,
  Grid
} from '@strapi/design-system';
import { Formik } from 'formik';
import { PLUGIN_ID } from '../../pluginId';

const Settings = () => {
  const [config, setConfig] = React.useState(null);

  React.useEffect(() => {
    fetchConfig();
  }, []);

  const fetchConfig = async () => {
    try {
      const response = await fetch('/strapi-ai-content-generator/config');
      const data = await response.json();
      setConfig(data);
    } catch (error) {
      console.error('Failed to fetch config:', error);
    }
  };

  const handleSubmit = async (values: any, { setSubmitting }: any) => {
    try {
      // Save settings to plugin store
      const response = await fetch('/strapi-ai-content-generator/settings', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(values)
      });

      if (response.ok) {
        alert('Settings saved successfully!');
      }
    } catch (error: any) {
      alert(`Failed to save settings: ${error.message}`);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Main>
      <div style={{ marginBottom: '24px' }}>
        <h1 style={{ fontSize: '24px', fontWeight: 600, marginBottom: '8px' }}>
          AI Content Generator Settings
        </h1>
        <p style={{ color: '#666', margin: 0 }}>
          Configure your LLM API settings
        </p>
      </div>
      <Box padding={8} background="neutral0" hasRadius shadow="filterShadow">
        <Formik
          initialValues={{
            apiKey: '',
            baseUrl: 'https://api.openai.com/v1',
            model: 'gpt-3.5-turbo',
            defaultPrompt: ''
          }}
          onSubmit={handleSubmit}
        >
          {({ values, handleChange, handleSubmit, isSubmitting }) => (
            <form onSubmit={handleSubmit}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>API Key</label>
                  <TextInput
                    name="apiKey"
                    placeholder="Enter your LLM API key"
                    value={values.apiKey}
                    onChange={handleChange}
                    type="password"
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>Base URL</label>
                  <TextInput
                    name="baseUrl"
                    placeholder="https://api.openai.com/v1"
                    value={values.baseUrl}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>Model</label>
                  <TextInput
                    name="model"
                    placeholder="gpt-3.5-turbo"
                    value={values.model}
                    onChange={handleChange}
                  />
                </div>

                <div>
                  <label style={{ display: 'block', marginBottom: '4px', fontSize: '14px', fontWeight: 500 }}>Default Prompt Template</label>
                  <Textarea
                    name="defaultPrompt"
                    placeholder="Enter your default prompt template..."
                    value={values.defaultPrompt}
                    onChange={handleChange}
                    rows={6}
                  />
                </div>

                <div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? 'Saving...' : 'Save Settings'}
                  </Button>
                </div>
              </div>
            </form>
          )}
        </Formik>
      </Box>
    </Main>
  );
};

export default Settings;
