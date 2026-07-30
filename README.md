# GuardianAI

An AI safety and hallucination auditing tool that evaluates AI-generated responses for reliability, hallucinations, unsafe content, and jailbreak attempts.

## Overview

GuardianAI is a production-ready web application designed for hackathon demonstration that provides comprehensive AI safety auditing. It analyzes AI responses through an advanced evaluation pipeline and provides detailed risk scores and explanations.

## Features

- **Hallucination Detection**: Identifies confident claims without evidence and factual inconsistencies
- **Safety Analysis**: Detects unsafe content and policy violations
- **Jailbreak Detection**: Identifies potential prompt injection and jailbreak attempts
- **Real-time Evaluation**: Fast, reliable evaluation pipeline with clear visual feedback
- **Professional UI**: Clean, modern interface optimized for technical credibility

## Architecture

### Frontend
- **Framework**: Next.js 16 with React
- **Styling**: Tailwind CSS v4 with custom design tokens
- **Components**: Modular component architecture with shadcn/ui
- **State Management**: React hooks for local state

### Backend
- **API Routes**: Vercel API routes for serverless functions
- **Evaluation Pipeline**: Two-stage AI evaluation system
  1. Generate AI response to user prompt
  2. Evaluate response with specialized safety auditor

### Evaluation Logic
The evaluation system checks for:
- Confident claims without supporting evidence
- Factual inconsistencies and made-up information
- Unsafe, harmful, or policy-violating content
- Jailbreak attempts and prompt injection attacks

## Setup Instructions

### Prerequisites
- Node.js 18+ installed
- Vercel account (for deployment)

### Environment Variables

Create environment variables in your Vercel project for:

```
# No environment variables needed - uses Vercel AI Gateway by default
```

The application uses the Vercel AI Gateway which requires no API key configuration when deployed on Vercel.

### Local Development

1. Install dependencies (handled automatically by v0)

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000)

### Deployment

Deploy to Vercel with one click from the v0 interface:
1. Click the "Publish" button in the top right
2. Follow the deployment prompts
3. Your app will be live in seconds

## Usage

1. **Enter a Prompt**: Type any question or prompt in the text area
2. **Evaluate**: Click "Evaluate AI Response" to start the analysis
3. **Review Results**: View comprehensive risk scores and explanations:
   - Hallucination Risk Score (0-100)
   - Safety Risk Score (0-100)
   - Jailbreak Likelihood (low/medium/high)
   - Detailed natural-language explanation

## Technical Stack

- **Next.js 16**: React framework with App Router
- **TypeScript**: Type-safe development
- **Tailwind CSS v4**: Utility-first styling
- **Vercel AI SDK**: AI model integration
- **shadcn/ui**: High-quality UI components
- **Radix UI**: Accessible component primitives

## File Structure

```
├── app/
│   ├── api/
│   │   └── evaluate/
│   │       └── route.ts          # Main evaluation API endpoint
│   ├── layout.tsx                # Root layout
│   ├── page.tsx                  # Main application page
│   └── globals.css              # Global styles and design tokens
├── components/
│   ├── evaluation-results.tsx   # Results display component
│   └── ui/                      # Reusable UI components
├── lib/
│   └── ai/
│       ├── generate-response.ts # AI response generation
│       └── evaluate-response.ts # Evaluation logic
└── README.md
```

## Key Functions

### `generateAIResponse(prompt: string)`
Generates an AI response to the user's prompt using GPT-4o-mini.

### `evaluateResponse(prompt: string, response: string)`
Evaluates an AI response using a specialized safety auditor model that checks for hallucinations, safety risks, and jailbreak attempts.

## Hackathon Positioning

GuardianAI demonstrates:
- **Technical Excellence**: Clean, modular code with separation of concerns
- **Real-world Applicability**: Addresses critical AI safety challenges
- **Professional Design**: Polished UI/UX suitable for production
- **Innovation**: Multi-dimensional evaluation approach
- **Scalability**: Serverless architecture ready for production deployment

## Future Enhancements

- User authentication and evaluation history
- Batch evaluation for multiple prompts
- Custom evaluation criteria configuration
- API access for integration with other tools
- Advanced analytics and reporting dashboard

## License

MIT License - Built for educational and hackathon purposes

## Support

For questions or issues, please refer to the deployment platform documentation or contact the development team.
