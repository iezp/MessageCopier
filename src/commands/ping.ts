import { SlashCommandBuilder, ChatInputCommandInteraction } from "discord.js";

export const data = new SlashCommandBuilder()
	.setName('ping')
	.setDescription('🏓')

export async function execute(interaction: ChatInputCommandInteraction) {
	await interaction.deferReply()

	let msg = await interaction.fetchReply();

	await interaction.editReply(`🏓 WS: ${interaction.client.ws.ping}ms, API: ${msg.createdTimestamp - interaction.createdTimestamp}ms`);
}