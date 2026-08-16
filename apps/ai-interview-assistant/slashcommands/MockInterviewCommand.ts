import {
    ISlashCommand,
    SlashCommandContext,
} from '@rocket.chat/apps-engine/definition/slashcommands';
import {
    IHttp,
    IModify,
    IPersistence,
    IRead,
} from '@rocket.chat/apps-engine/definition/accessors';
import { AiInterviewAssistantApp } from '../AiInterviewAssistantApp';
import { GeminiAIService } from '../services/GeminiAIService';

export class MockInterviewCommand implements ISlashCommand {
    public command = 'mock-interview';
    public i18nParamsExample = 'start <role> | evaluate <answer>';
    public i18nDescription = 'Launches interactive AI technical mock interview session in channel';
    public providesPreview = false;

    constructor(private readonly app: AiInterviewAssistantApp) {}

    public async executor(
        context: SlashCommandContext,
        read: IRead,
        modify: IModify,
        http: IHttp,
        persis: IPersistence,
    ): Promise<void> {
        const args = context.getArguments();
        const sender = context.getSender();
        const room = context.getRoom();
        const builder = modify.getNotifier().createNew();

        if (args.length === 0 || args[0] === 'help') {
            const helpText = `🤖 **AI Smart Mock Interview Bot Commands:**
• \`/mock-interview start <role>\` - Generate AI interview questions for a role (e.g. \`/mock-interview start Senior Backend Engineer\`)
• \`/mock-interview evaluate <answer>\` - Evaluate your response using LLM Function Calling & STAR format
• \`/mock-interview tools\` - View registered JSON LLM Function schemas`;

            builder.setRoom(room).setText(helpText);
            await modify.getNotifier().notifyUser(sender, builder.getMessage());
            return;
        }

        const subCommand = args[0].toLowerCase();
        const aiService = new GeminiAIService(http);

        if (subCommand === 'start') {
            const role = args.slice(1).join(' ') || 'Software Engineer';
            const question = await aiService.generateInterviewQuestion(role);

            const msgText = `🎯 **AI Technical Interview Session Started**
**Target Role:** ${role}

**Question:** ${question.question}
*Category:* ${question.topic} | *Difficulty:* ${question.difficulty}

*Reply with \`/mock-interview evaluate <your response>\` to receive instant AI evaluation scorecard.*`;

            builder.setRoom(room).setText(msgText);
            await modify.getNotifier().notifyUser(sender, builder.getMessage());
        } else if (subCommand === 'evaluate') {
            const candidateAnswer = args.slice(1).join(' ');
            const evalResult = await aiService.evaluateAnswer(candidateAnswer);

            const msgText = `📊 **AI Interview Scorecard**
**Overall Score:** ${evalResult.score}%

• **Technical Depth:** ${evalResult.technical_score}%
• **Communication Clarity:** ${evalResult.clarity_score}%
• **STAR Methodology:** ${evalResult.star_score}%

**Feedback:** ${evalResult.feedback}
**Suggestions:** ${evalResult.suggestions}`;

            builder.setRoom(room).setText(msgText);
            await modify.getNotifier().notifyUser(sender, builder.getMessage());
        }
    }
}
