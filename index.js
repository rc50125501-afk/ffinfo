require('dotenv').config();
const { Client, GatewayIntentBits, EmbedBuilder } = require('discord.js');
const axios = require('axios');

const client = new Client({
    intents: [GatewayIntentBits.Guilds]
});

client.once('ready', () => {
    console.log(`Logged in as ${client.user.tag}`);
});

client.on('interactionCreate', async interaction => {
    if (!interaction.isChatInputCommand()) return;

    if (interaction.commandName === 'info') {

        const uid = interaction.options.getString('uid');

        await interaction.deferReply();

        try {
            const response = await axios.get(`https://jcd-x-info.onrender.com/info?uid=${uid}&region=ind`);
            const data = response.data;

            const embed = new EmbedBuilder()
                .setTitle('Free Fire Info')
                .addFields(
                    { name: 'Name', value: data.basicInfo.nickname || 'N/A', inline: true },
                    { name: 'UID', value: data.basicInfo.accountId.toString(), inline: true },
                    { name: 'Level', value: data.basicInfo.level.toString(), inline: true },
                    { name: 'Likes', value: data.basicInfo.liked.toString(), inline: true }
                )
                .setColor(0xff0000);

            await interaction.editReply({ embeds: [embed] });

        } catch (error) {
            await interaction.editReply("Invalid UID or API Error");
        }
    }
});

client.login(process.env.TOKEN);