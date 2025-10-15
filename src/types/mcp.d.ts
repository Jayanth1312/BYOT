declare module '*.json' {
  const value: any;
  export default value;
}

type MCPServer = {
  name: string;
  owner: string;
  github_url: string;
  stars: number;
  language: string;
  topics: string[];
  license: string;
  title: string;
  description: string;
  features: string[];
  installation: {
    general: string;
  };
  code_examples: string[];
};
