require('dotenv').config();
const { REST, Routes, SlashCommandBuilder } = require('discord.js');

const commands = [
    new SlashCommandBuilder()
        .setName('info')
        .setDescription('Get Free Fire account info')
        .addStringOption(option =>
            option.setName('uid')
                .setDescription('Enter UID')
                .setRequired(true))
].map(command => command.toJSON());

const rest = new REST({ version: '10' }).setToken(process.env.TOKEN);

(async () => {
    try {
        await rest.put(
            Routes.applicationCommands(process.env.CLIENT_ID),
            { body: commands }
        );
        console.log('Slash command registered');
    } catch (error) {
        console.error(error);
    }
})();