import {
    App,
} from '@rocket.chat/apps-engine/definition/apps';
import {
    IAppAccessors,
    IConfigurationExtend,
    ILogger,
} from '@rocket.chat/apps-engine/definition/accessors';
import { MockInterviewCommand } from './slashcommands/MockInterviewCommand';

export class AiInterviewAssistantApp extends App {
    constructor(info: any, logger: ILogger, accessors: IAppAccessors) {
        super(info, logger, accessors);
    }

    public async extendConfiguration(configuration: IConfigurationExtend): Promise<void> {
        // Register slash command /mock-interview
        await configuration.slashCommands.provideSlashCommand(new MockInterviewCommand(this));
    }
}
