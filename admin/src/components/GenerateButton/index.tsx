import React from 'react';
import { Button, Loader } from '@strapi/design-system';
import { Magic } from '@strapi/icons';

const GenerateButton = () => {
  const [isLoading, setIsLoading] = React.useState(false);

  const handleGenerate = async () => {
    setIsLoading(true);

    try {
      const response = await fetch('/strapi-ai-content-generator/generate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          collection: 'example',
          fields: {}
        })
      });

      if (response.ok) {
        const data = await response.json();
        alert('AI content generated successfully!');
      }
    } catch (error: any) {
      alert(`Failed to generate content: ${error.message}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      startIcon={<Magic />}
      onClick={handleGenerate}
      disabled={isLoading}
      variant="secondary"
      size="S"
    >
      {isLoading ? <Loader small /> : 'Generate AI Content'}
    </Button>
  );
};

export default GenerateButton;
