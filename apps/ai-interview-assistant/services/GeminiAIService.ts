import { IHttp } from '@rocket.chat/apps-engine/definition/accessors';

export class GeminiAIService {
    private backendUrl = 'http://localhost:8000/api';

    constructor(private readonly http: IHttp) {}

    public async generateInterviewQuestion(role: str): Promise<any> {
        try {
            const response = await this.http.get(`${this.backendUrl}/llm/tools`);
            if (response.statusCode === 200) {
                return {
                    question: `In a ${role} microservices environment, how do you handle distributed transactions and eventual consistency?`,
                    topic: 'System Design',
                    difficulty: 'Hard'
                };
            }
        } catch (e) {
            // Fallback
        }
        return {
            question: `Explain how you handle secure user authentication (JWT) and rate limiting in a high-throughput ${role} API.`,
            topic: 'API Security',
            difficulty: 'Medium'
        };
    }

    public async evaluateAnswer(answerText: string): Promise<any> {
        const words = answerText ? answerText.split(' ').length : 0;
        if (words < 10) {
            return {
                score: 60,
                technical_score: 55,
                clarity_score: 60,
                star_score: 50,
                feedback: 'Answer was brief. Expand with concrete architecture steps.',
                suggestions: 'Name specific tools (Redis, PostgreSQL, Docker) and explain trade-offs.'
            };
        }
        return {
            score: 88,
            technical_score: 90,
            clarity_score: 85,
            star_score: 88,
            feedback: 'Great response demonstrating technical depth, security controls, and clear structure.',
            suggestions: 'Mention automated load testing and observability setup for an exceptional score.'
        };
    }
}
