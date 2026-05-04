require('dotenv').config();
const { Client, GatewayIntentBits, Partials, EmbedBuilder } = require('discord.js');

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent,
    GatewayIntentBits.GuildMembers,
    GatewayIntentBits.GuildMessageReactions
  ],
  partials: [Partials.Message, Partials.Reaction, Partials.User]
});

// BOT READY
client.on('clientReady', () => {
  console.log(`Logged in as ${client.user.tag}`);
});

// COMMAND TO SEND RULES
client.on('messageCreate', async (message) => {
  if (message.content === '!setrules') {

    const embed = new EmbedBuilder()
      .setTitle('📜 Server Rules')
      .setDescription(`
⊲ · 1 · Follow All Terms Of Service Below
You will abide by all Terms Of Service presented:
Discord ToS
HoYoverse ToS
Discord Community Guidelines
Failure to follow any of the terms listed can result in indefinite consequence.

⊲ · 2 · Self Conduct & Behavior
Members should respect everyone equally. Everyone is welcome to our community regardless of ethnicity, gender, race, etc. Discrimination will not be tolerated. Discrimination or harassment of any kind will be handled accordingly by our team. Keep in mind if you notice a situation contact our modmail! Mini-modding, instigation, or drama will all lead to potential warnings especially if said behavior is consistent.

⊲ · 3 · Media & Artwork
Members are welcome to share their own content at any time. However, direct self promotion such as "Subscribe!" or "Follow Me!" is strictly prohibited. Any content posted must be SFW, implying no NSFW or NSFL content will be posted at anytime. If you're unsure your content is safe DM our modmail for confirmation. NSFW/NSFL content could include the following: suggestive/erotic, sexual intent, and sensitive content (I.e. death, self harm, hardcore gore, etc.). AI artwork is strictly prohibited. Any AI work posted will be deleted. You're welcome to post artist's work however there should be a direct link to their work. We encourage our members to credit all artists appropriately.

⊲ · 4 · Try to be respectful, patient, and sensible. Drama is not allowed here! Follow the etiquette pinned per channel and in VC make sure others are comfortable with discussed topics, stop when asked, and let others finish speaking.

⊲ · 5 · Calls to violence, slurs, racism, sexism, LGBTQIA+phobia, sectarian discrimination, victim blaming, hate symbols, and defending atrocities like genocide will NOT be tolerated! Do NOT mention IRL political parties nor politicians (including primarily politics focused influencers)

React with <:SigridStare:1500540914072813680> to gain access.
      `)
      .setColor(0x00AE86);

    const sentMessage = await message.channel.send({ embeds: [embed] });

    await sentMessage.react('1500540914072813680');
  }
});

// REACTION ROLE SYSTEM
client.on('messageReactionAdd', async (reaction, user) => {
  if (user.bot) return;

  try {
    await reaction.fetch();

    if (reaction.emoji.id === '1500540914072813680') {

      const member = await reaction.message.guild.members.fetch(user.id);

      const role = reaction.message.guild.roles.cache.get('1500539423685869761');

      if (!role) {
        console.log("Role not found");
        return;
      }

      await member.roles.add(role);
      console.log("Role added successfully");
    }

  } catch (err) {
    console.log(err);
  }
});

// LOGIN
client.login(process.env.TOKEN);