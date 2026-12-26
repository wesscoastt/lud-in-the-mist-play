var e=`house`,t=`house_up`,n=`lud`,r=`environs`,i=`academy`,a=[{id:`a2_autumn`,act:2,title:`The Wind in the Crabapple Blossoms`,sub:`Act Two`,who:`nathaniel`,at:`${e}:garden`,hour:8.2,season:`autumn`,c:`VI`,goal:`Walk down the garden to the river`,mark:`${n}:river`,journal:`The summer went as summers do. The Senators whipped the Dapple and played bowls. Ranulph is well. Ranulph is brown. Ranulph is *happy,* Leer tells me so every week. He says it as one might recommend a hotel.

Prunella has gone back to Miss Crabapple's for the autumn term. There's a new dancing-master. She says he is “heavenly”, and Marigold says that's what she was afraid of.

There are leaves coming down the river that don't come off any tree of ours.`,cast:{marigold:{at:`${e}:parlour`},hempie:{at:`${t}:hempie`,act:`tend`},pimple:{at:`${e}:hall`},stableboy:{at:`${n}:stableboy`}},need:[`use_dapple`],use:{dapple:e=>e.play(`[cam -83 g1.9 168.4 -78.5 -3 176.6]
        [do me down]
        > The Dapple comes down out of the mist, and it's carrying leaves: scarlet, and a yellow you could read by. There isn't a tree that colour between here and the hills.
        ~ It rises on the other side. Everybody knows that. It comes in under our wall every day of the year, and nobody's ever asked it for its papers.
        [insight notice dapple_leaves]
        [clue law_disgrace]
        me: I *will* go and see him. I'll go at the half-term.
        ~ The Mayor may not leave Lud, except on circuit. I looked it up. I was so relieved that I was ashamed.
        [fade out]
        [wait 0.6]`),mending:s}},{id:`a2_moonlove`,act:2,who:`ambrose`,at:`${n}:honLawn`,hour:12.1,c:`VII`,goal:e=>e.has(`chase_done`)?`Get through the crowd at the West Gate`:`Catch Moonlove!`,mark:e=>e.has(`chase_done`)?`${n}:westgate`:null,journal:`*(Ambrose told me all this afterwards, a piece at a time, looking out of the window. I have written it as he would have liked it written. That is to say, I've left some things out.)*

It was noon. He was on his lawn, with a pipe, thinking about the price of flower-in-amber.`,cast:{jessamine:{at:`${n}:honLawnB`,act:`sleep`},moonlove:{at:`${n}:honeysuckle`}},need:[`coffin_seen`],chase:{id:`moonlove`,path:[[-108,40],[-108.5,60],[-100,63],[-112,61],[-125,59],[-138,59],[-149,59]],speed:4.35,lose:34,done:`chase_done`},async start(e){await e.play(`
        [place me -104.6,30.5,2.6]
        [place moonlove -108,24,0.6]
        [emo moonlove afraid]
        [cam -107.6 1.7 33.6 -106 1.35 27]
        [act jessamine sleep]
        > Dame Jessamine is asleep, with the pug. There are bees. It is as fine a day as money can buy.
        [walk moonlove -105.6,29 run]
        moonlove(afraid): *The horror of midday!*
        me: Moonlove? Why aren't you at— What have you done with your *shoes?*
        moonlove(afraid): The tune won't stop. It never stops! Break the fiddle. Oh, *break* it, somebody! Cut the strings and let me out!
        me(uneasy): There's no fiddle, my pet. Look. It's only Father. Come and sit down.
        moonlove(afraid): It's so *light.* I want the dark. I want the dark!
        [walk moonlove -108,40 run &]
        [wait 0.8]
        me(afraid): Moonlove! *MOONLOVE!*`),e.v.chase()},reach:{chaseEnd:o}},{id:`a2_academy`,act:2,who:`ambrose`,at:`${r}:academy`,hour:13.4,c:`VII`,goal:e=>e.has(`prunella_asked`)?`Leave the Academy`:`Get the truth out of Miss Crabapple`,mark:e=>e.has(`prunella_asked`)?`${i}:window`:`${i}:primrose`,cast:{primrose:{at:`${i}:primrose`,emo:`uneasy`},prunella:e=>e.has(`primrose_asked`)?{at:`${i}:prunella`,emo:`inspired`}:null,bess:{at:`${i}:kitchen`},duke:null},need:[`window_seen`],journal:`He'd sent three grooms after her on his best horses, and he turned round and went the other way, to the place she had run from. He says he was perfectly calm. People were getting off the pavement.`,talk:{primrose:async e=>{if(e.has(`primrose_asked`))return e.play(`primrose(uneasy): I'm *sure* I couldn't say, Master Ambrose. The dear girls. So high-spirited.`);await e.play(`
          primrose(happy): Master *Ambrose!* What a— what an honour, I'm sure, and me in my second-best turban!
          [do primrose wipe]
          > She has been crying. She's powdered over it, twice.
          me(cross): My daughter has just run through the streets of Lud, barefoot, raving. What have you done to her?
          primrose(uneasy): Done? *I?* Oh, the sun, you know. At noon. So *strong* for the time of year. And dear Moonlove is all nerves. So was the poor Duke. He never could abide—
          me: What *Duke,* ma'am?
          primrose: Nobody! Nobody.`),await e.talk({dance:{t:`She spoke of a fiddle`,d:`primrose: That will be Professor Wisp! The new dancing-master. An *artist.* He says our girls have the lightest feet in Dorimare. He hardly has to call the figure, they simply… can't stop.`},bully:{t:`[Countenance 3] “Look at me, ma’am. I am a judge.”`,d:async e=>{e.insight(`countenance`,`primrose_break`),await e.play(`[do primrose down]
> Her enormous smile stays where it is. Behind it, somebody quite small looks out.
primrose(afraid): I only ever wanted them to have *something lovely.* Before you married them to somebody.`)}}},{girl:{t:`Send me one of the other girls`}}),e.set(`primrose_asked`),await e.play(`primrose: Prunella! *Pru*-nella, my love! The dear Mayor's little girl, she's Moonlove's very shadow, she'll tell you there's nothing in it at all.
[place prunella 5.4,1.5,-1.57]
[emo prunella dreamy]
[walk prunella 3.2,1.5 1.4,1.2]
[turn prunella me]`)},bess:e=>e.play(`[do bess laugh]
> A handsome painted woman, chopping onions. She can't hear you and she can't answer, and she's laughing at you.`),prunella:async e=>{await e.play(`
          [do prunella away]
          > She was as pretty as a peach at Easter. She's thinner now, and rather plain. She looks at you the way one looks at a clock.
          me: Prunella. You know me.
          prunella(dreamy): You're Master Ambrose. You think they're reptiles.
          me: What did Moonlove mean, cut the fiddle strings?
          prunella(afraid): *She can't do that!* She mustn't. We'd all… She can't do that.
          prunella(sly): Perhaps she's eaten *fairy fruit.*
          > She says it with a little mocking curl at the edge, like a much older person. You have known this child since she was an hour old.`),e.set(`prunella_asked`),e.holds(`slipper`)&&await e.play(`~ Out. Out of here, before I break something. But there's a draught from that window. Who has left it open?`)}},use:{slipper:async e=>{if(e.holds(`slipper`))return e.play(`> Wools, needles, a paper of pins. Nothing else.`);await e.play(`> A canvas slipper, half embroidered, in bright wools. Strawberries. *Purple* ones.
        me: What is this?
        primrose(shy): Oh! That's private! That is for the dear Doctor's *birthday!*
        ~ I never saw a strawberry that colour. I'd not like to see it on a plate.
        [do primrose turban]
        [do me pocket]
        [hold me slipper]
        > When she turns to straighten her turban, you put it in your pocket. You're a judge. You have seen how it's done.`),e.give(`slipper`),e.clue(`slipper`)},garden_window:async e=>{if(!e.has(`prunella_asked`))return e.play(`> Miss Crabapple's garden. Apple trees, and ivy, and blue squills in October.`);await e.play(`
          [cam -4.2 1.6 1.2 -4.2 1.45 6]
          [place duke -3.92,6.3,3.2]
          [show dukeghost]
          [music none]
          > There is somebody in the garden.
          > He is standing under the apple trees, in green. Hair to his collar, like new copper. One shoulder higher than the other. He has a hunting-horn, with flowers wound round it, and in his other hand, as you might hold your hat, a skull.
          [wait 1.2]
          ~ I know him. I've sat under his picture every Thursday for thirty years.
          [emo duke happy]
          [act duke bow]
          > He bows.
          [wait 1]
          [gone duke]
          [sfx laugh]`),e.clue(`duke_window`),e.unease(.2);let t=await e.ask({sun:`“Sun. I’ve had too much sun.”`,law:`“By the Harvest of Souls.”`,look:`[Notice 1] Look at the grass`});t===`sun`&&await e.play(`~ Hallucination. There's a word for it. Once you've a word for it, you can go home.`),t===`law`&&await e.play(`> You hear yourself say it. It has been a perfectly good oath all your life. You have never before wondered whose harvest.`),t===`look`&&await e.play(`> The dew's still on it, under the trees. There isn't a footmark anywhere.`),await e.play(`~ I shall find who has done this if I have to pull the whole of Lud down, and myself with it. Disgrace! Let there be disgrace. I'll take it in both hands.
[fade out]
[set window_seen]
[wait 0.6]`)}}},{id:`a2_bleed`,act:2,who:`ambrose`,at:`honeysuckle:hall`,hour:17.5,c:`VIII`,goal:`Speak to Doctor Leer, in your own pipe-room`,mark:`honeysuckle:seat2`,journal:`When he got home the servants had sent for the Doctor, for Jessamine. She'd had hysterics. Leer had got her on to bridal chests and she was quite happy again.`,cast:{leer:{at:`honeysuckle:seat2`},jessamine:{at:`honeysuckle:window`}},need:[`leer_bled`],talk:{jessamine:e=>e.play(`jessamine(happy): The dear Doctor says we should be thinking of Ranulph Chanticleer. For *Moonlove!* He's only twelve, but it gives one time for the linen.
me(tender): Yes, my dear.
jessamine: She'll be back by supper, won't she?
me: …Yes, my dear.`),leer:async e=>{await e.play(`
          [sit honeysuckle:seat]
          [hold leer glass]
          [hold me glass]
          leer: My poor friend. Not a word till you've drunk something.
          [do me drink]
          me: She was seen going west. Running like a hare. She'll be over the hills by dark.
          leer(tender): Tell me all of it.
          > And you do. He's an excellent listener. It is only afterwards you wonder what he was listening for. You even tell him about the window.
          leer(sly): Optical delusions. Legal fictions. And so the world wags on!
          me: I found this.`),await e.play(`
          [emo leer afraid]
          [lay me -1.36,.76,-1.36]
          [wait 0.6]
          [hold me slipper]
          [do me offer]
          [wait 0.7]
          [lay me -.86,.76,-1.12,.6]
          > You put the slipper on the table between you.
          [wait 0.8]
          [do leer horror]
          > The colour goes out of him from the top, like wine out of a glass. For a moment he's a little old man looking at something he had forgotten.
          me: It's for you, I'm told. Is that fairy fruit?
          leer(tense): …What? *Fairy* fruit! No. Oh, no. Dear me, no. I daresay it's some rarity from the Cinnamon Isles. She has no eye, poor soul.`),e.insight(`notice`,`leer_slipper_face`),await e.play(`
          leer: But since the word has been *said.* I wonder that Nathaniel hasn't told you.
          me: Told me what?
          leer(sad): About his boy. He ate it, you know. In the winter. One of the worst cases I have ever seen. I did what I could. Nat's known for months.
          me(cross): He *knew?* He knew it was loose in Lud, and he let me send my girl to—
          leer: Mumchance warned him, too. I shouldn't have spoken. Nat has his reasons. He's never been quite… Has he ever told *you* whether he's tasted it? As a lad?
          ~ I remember a night in an attic. He plucked a string, and he had a look on his face. She had it today.`),e.clue(`leer_ate_fruit`),await e.play(`> You are thinking of something else altogether. Of that wretched funeral at the gate.`),await e.ask({ask:`“Leer. Do the dead bleed?”`}),await e.play(`
          [emo leer afraid]
          [cam -.7 1.5 .75 .12 .86 -1.9]
          [wait 0.3]
          [shake 0.3]
          [drop leer]
          [pose leer stand]
          [walk leer -.12,-1.64 &]
          [wait 0.4]
          [do leer start]
          [wait 0.9]
          > He is on his feet. His glass is on the floor.
          leer(afraid): What do you mean? *What do you mean by that?* Who has been—
          me: At the West Gate. A coffin. It was dripping. It quite turned me up.
          [wait 1]
          [emo leer happy]
          leer(happy): A *coffin!* Oh! Oh, my dear sir!
          [walk leer -.62,-2.74]
          [turn leer -.62,-3.6]
          [do leer mantel]
          > He laughs until he has to hold the mantelpiece. You have seldom seen a man so tickled.
          leer: What a very grisly question! No. No, take it from me, as a physician. They don't. They can't be got to do anything. Good night!
          [leave leer 1.5,-.4 3.1,1 5.2,1.4 5.5,3.2 &]
          [wait 1.4]`),e.clue(`dead_bleed`),await e.play(`~ I must see Nat. *Now.*
[fade out]
[set leer_bled]
[wait 0.5]`)}}},{id:`a2_breach`,act:2,who:`nathaniel`,at:`${e}:parlour`,hour:20.4,c:`VIII`,goal:`Help Polydore with the moth`,mark:`${e}:hearth`,journal:`I heard of it from Ambrose himself. I would rather have heard it from anybody else in the world.

We were hunting a moth.`,cast:{polydore:{at:`${e}:hearth`,act:`reach`},marigold:{at:`${e}:parlourSeat`},dreamsweet:{at:`${e}:parlourWin`}},need:[`breached`],talk:{marigold:e=>e.play(`marigold(happy): Tally-ho, Nat. He's gone to earth behind the clock.`),dreamsweet:e=>e.play(`dreamsweet: He's *quite* serious about it. It's rather sweet. It's the only thing he is.`),polydore:async e=>{await e.play(`
          polydore(happy): Soho! He breaks covert! A moth of ten, by his antlers!
          [cue moth]
          [cam -7.0 1.6 3.0 -9.6 1.9 5.6]
          me(happy): View halloo! He's making for the curtains!
          [sfx door]
          [place ambrose -1.7,3.6,-1.57]
          [cam -8.6 1.7 4.6 -4.0 1.4 3.0]
          [walk ambrose -3.6,3.6 -4.3,2.9]
          [turn me ambrose]
          marigold(happy): Ambrose! Just in time. Do the Honeysuckles—
          ambrose(cross): The curse of our country has fallen upon you and me, Nat Chanticleer. *And you are hunting moths.*
          > *Curse.* You had a kitchen-maid called Kirstie, once. It sounded too like it. You sent her away.`),e.unease(.15),await e.play(`
          ambrose: My girl's gone over the hills. She was fed on filth, at that school, where yours is. And you *knew* it was about. Your own boy was rotten with it, and you sent him off to the country and you held your tongue!
          marigold(afraid): *Prunella?* Nat, what does he mean?
          me(afraid): Who told you that?
          ambrose: Then it's true.`);let t=await e.ask({truth:`“It’s true. I was ashamed.”`,hurt:`“You come into my house, and call my son rotten?”`,leer:`“Leer told me the boy never touched it!”`});t===`truth`&&(e.set(`breach_honest`),e.trust(`ambrose`),await e.play(`ambrose(sad): *Ashamed.* There's a statute, Nat. A family holds nothing in common but its disgrace. You might have held it with *me.* I'd have taken half.
me: Brosie—
ambrose(cross): She was barefoot!`)),t===`hurt`&&await e.play(`ambrose: I'll call him what he is! I'll call *you* what you are!
[do me jab]
[do ambrose jab]
me(cross): Say it, then!`),t===`leer`&&await e.play(`ambrose: Leer told *me* he was the worst case he ever saw, and that you knew! One of you is a liar, and I've known him to be a gentleman!
~ He told me one thing, and Ambrose another. I'll think of that tomorrow. I can't think of it now, I am too angry.`),await e.play(`
          ambrose(cross): You were always the same! You had a look on you when we were lads, over that damned lute! I ought to have *known!*
          me(cross): Get out! Get out of my house, you— you fat-headed old— You *Son of a Fairy!*
          [emo ambrose sad]
          [wait 1.2]
          [do ambrose hips]
          > You've been friends for forty-four years. It has taken about four minutes.
          ambrose(stiff): Madam. Vigil. Good night.
          [leave ambrose -3.5,3.6 -1.5,3.6 -.4,1]
          [sfx door]
          marigold(afraid): Nat. *Where is Prunella?*
          [fade out]
          [set breached]
          [wait 0.8]`)}}},{id:`a2_empty`,act:2,at:`${r}:academy`,hour:9,c:`IX`,set:[`pariah`],goal:e=>e.s.clues.danced_shoes&&e.s.clues.stained_sacks?`Ask Mother Tibbs what she saw`:`Search the Academy`,mark:e=>e.s.clues.danced_shoes&&e.s.clues.stained_sacks?`${i}:tibbs`:`${i}:loft`,journal:`Mumchance went to the Academy with a warrant, and there was nobody to serve it on.

They were seen going along the West Road, all of them, singing. A goatherd said they went up into the hills like smoke. Prunella too.

I could not stay in the house. I've come to look at an empty school.`,cast:{mumchance:{at:`${i}:parlour`},tibbs:{at:`${i}:tibbs`,act:`dance`},bess:null,primrose:null},need:[`danced_shoes`,`stained_sacks`,`tibbs_heard`],talk:{mumchance:e=>e.play(`mumchance(uneasy): Your Worship. You didn't ought to be here. I've been over it with a… I've been over it.
        me: Where's Miss Crabapple?
        mumchance: Doctor Leer found her. Down at the wharf, crying, trying to get on a boat. Brought her in himself. It's a mercy we've got him. We've put her in the Guild Hall, in the room for the better class of prisoner. Receiving *silk.*
        mumchance: …The Doctor don't blame you, sir. He's been telling everybody so.`),tibbs:async e=>{await e.play(`
          [place tibbs academy:tibbs]
          [pose tibbs kneel]
          [hold tibbs shoe]
          [do tibbs work]
          [turn me tibbs]
          > She is sitting on the kitchen floor with a dancing-shoe in her lap, stroking it as if it were a hurt pigeon.
          tibbs(sad): All my pretty birds. I left the cage open. Off they flew.
          me: Where did they go, Mother Tibbs?
          tibbs(dreamy): Dancing day and night, day and night. Look at her poor sole. It's stony dancing, on dreams.`);let t=await e.ask({who:`Who played for them?`,white:`“Did they eat something?”`,sit:`Sit down on the floor beside her`});t===`who`&&await e.play(`tibbs(happy): Old Portunus! He's fiddler to the Emperor of the Moon. He's been dead for *years.*`),t===`white`&&await e.play(`tibbs(happy): White fruit off the Milky Way. You have to shake the branch.`),t===`sit`&&(e.trust(`tibbs`),await e.play(`[pose me kneel]
[do tibbs lay me]
> She leans her head on your shoulder. She smells of soap.
tibbs(tender): Yours went last. She came back for her comb.`)),e.set(`tibbs_heard`)}},use:{shoes:async e=>{await e.play(`[cam 4.3 .95 -6.4 6.3 .12 -8.3]
> Under every bed, a pair of shoes. Good ones, from Hobson's. Danced through to the welt.
> The smallest pair have *P.C.* inked on the lining, in her round hand, so that they shouldn't get lost.`),e.clue(`danced_shoes`)},loft_sacks:async e=>{await e.play(`[place me -2.55,-8.5,-1.7]
[cam -3.5 1.5 -6.9 -4.0 .15 -8.8]
[do me look]
> Empty, and damp. There are stains on them that make your eyes slide off.
~ It lay up here among the apples. In *sacks.* How do you get twelve sacks past two gates and a Captain of Yeomanry?`),e.clue(`stained_sacks`)},loft_wall:e=>e.play(`[cam 4 1.4 -8.75 4 1.18 -9.9]
> Old lovers' initials, cut deep. And one set quite new: **P. C. & E. L.**
~ Primrose Crabapple. And who?`),slipper:e=>e.play(`> Wools and needles. She'd been making something small.`),garden_window:e=>e.play(`> An ordinary garden. The squills are out, in October.`)},enter:{}},{id:`a2_pariah`,act:2,at:`${n}:westgate`,hour:11.5,c:`IX`,goal:e=>e.has(`use_puppets`)?`You want to be alone. Go up to the Fields of Grammary`:`Walk home through the town`,mark:e=>e.has(`use_puppets`)?`${n}:grammary`:`${n}:puppets`,journal:`Half the Senate had daughters at that school. They're not angry. They only stop talking when I come in.

Prim sent his *apprentice* to wind my clocks. Not one of my family has been wound by an apprentice since the Republic began.`,cast:{puppeteer:{at:`${n}:puppeteer`,act:`laugh`},rackabite:{at:`${n}:rackabite`},flack:{at:`${n}:flack`},rosie:{at:`${n}:prim`},tibbs:null,marigold:{at:`${e}:parlour`,emo:`sad`},apprentice:{at:`${e}:clock`,act:`tend`},hempie:{at:`${t}:hempie`}},need:[`chapel_ajar`],talk:{rackabite:e=>e.play(`rackabite(stiff): We're out of mutton.
me: It's hanging behind you, Rackabite.
rackabite: We're out of it to *some.*
> Mab thumps her tail. Nobody has told Mab.`),flack:e=>e.play(`flack(stiff): Ah. Chanticleer. I was just crossing the road.`),rosie:e=>e.play(`rosie(sly): Pa says he'd come himself, only he's particular whose hall he stands in.`),apprentice:async e=>{await e.play(`[do apprentice work]
> A long young man in a neat black wig, with a mouth like a clock stopped at twenty-five past seven. He's winding your grandfather clock. When he has finished he wipes his fingers.
          apprentice(stiff): It goes, sir. For the present.
          me: Is there something wrong with it?
          apprentice(stiff): I'm sure it's not for me to say what a gentleman keeps in his clock.`),e.rank(`notice`)>=2&&(e.insight(`notice`,`wig`),e.set(`saw_wig`),await e.play(`~ The wig's a shade too low on one side. And under it, just there, by the ear… no. He has turned away.`))},puppeteer:e=>e.play(`puppeteer(sly): Nothing personal, your Worship. It's what they're paying for.`),marigold:e=>e.play(`marigold(sad): Don't. If you talk about it, I shall be sick. I have been sick twice.`)},use:{puppets:async e=>{await e.play(`
        [place nathaniel -16.4,64.2,2.6]
        [show puppets]
        [cam -14.1 1.74 63.3 -13.55 1.54 59]
        > A crowd in front of a striped booth. The villain has a red wig, a pillow up his doublet, and a cock's tail. His name is *Nat Cock o' the Roost.*
        puppeteer(happy): “What's in the basket, Master Nat?” “Oh! Only papples and ares! Only papples and ares, from over the hill!” *(And he gives one to a little doll in a school pinafore. And she spins round, and round, and falls down flat.)*
        > The laughing stops, from the back forward, as they see who's standing there.`);let t=await e.ask({clap:`Applaud`,leave:`Walk away`,speak:`“That one was my daughter.”`});t===`clap`&&(e.insight(`countenance`,`clapped`),await e.play(`[do me clap]
[do puppeteer bow]
> You clap. It's very loud, one man clapping. The puppet-man, who knows his trade, takes a bow, and doesn't look at you.`),e.set(`puppet_clap`)),t===`speak`&&(e.set(`puppet_spoke`),await e.play(`[cue puppets go]
[do puppeteer slump]
> Nobody says anything. A woman picks up her basket. In half a minute there is only you, and the booth, and a man with his hand inside a doll.
puppeteer(shy): …I've a wife and four, sir.`)),t===`leave`&&await e.play(`[cam -24.5 1.8 67.6 -15.5 1.45 61.6]
[walk me -20.4,66.4]
[sfx cock]
[crowd laugh 3]
> Behind you, somebody crows.`),await e.play(`[hide puppets]`),e.unease(.1)}},enter:{lud:async()=>{}},reach:{grammary:async e=>{e.has(`saw_ajar`)||(e.set(`saw_ajar`),await e.play(`~ Here. It's quiet here. Nobody up here has a word to say against me.
        > The wind's from the west. Below you is the whole town, and the two rivers coming down side by side, taking their time about it.
        ~ They say it's where they go. The dead. Over the hills, to hoe somebody else's flowers. I can't believe it of old Spike the baker.
        > Something is knocking. Very lightly, wood on stone.
        [cam -89.5 g1.8 -98.5 -95.4 g1.7 -104.2]
        [wait 1.5]
        ~ The door of our chapel. It's *open.*`),e.clue(`chapel_ajar`),e.set(`grammary_open`),await e.play(`[place me -92.9,-100.6,3.6]
[cam -90.6 g1.8 -101 -95.5 g1.5 -105.4]
[walk me -94.6,-104]
me: Hempie must have been up with the flowers.
[turn me -95.4,-105.3]
[do me tug]
[cue ajar]
[wait 1.3]
> You pull it to. It is very well oiled.`))}}},{id:`a2_song`,act:2,at:`${e}:front`,hour:18.6,c:`X`,goal:e=>e.has(`quarrelled`)?`Go up to Hempie`:`Marigold is in the parlour`,mark:n=>n.has(`quarrelled`)?`${t}:hempie`:`${e}:parlourSeat`,journal:`I thought, when I came in, I'd say something kind to her. I had it all ready, I'd made it up on the hill. There was a line of a song in it.`,cast:{marigold:{at:`${e}:parlourSeat`,emo:`sad`},hempie:{at:`${t}:hemSeat`,act:`tend`},apprentice:null,pimple:{at:`${e}:hall`}},need:[`note_open`],talk:{marigold:async e=>{if(e.has(`quarrelled`))return e.play(`marigold(stiff): Go away, Nat.`);await e.play(`> She has had the fire lit early. She looks young, and very tired. For a moment you're twenty-three, and it's her mother's parlour.`);let t=await e.ask({kiss:`Kiss the back of her neck`,song:`“*I’ll weave her a wreath of the flowers of grief…*”`,sit:`Sit down, and say nothing`});t===`kiss`&&await e.play(`[do me kiss marigold]
[wait 1.2]
[do marigold no]
marigold(cross): *Don't.* You know I can't bear that.`),t===`song`&&await e.play(`marigold(cross): Oh, for pity's sake, Nat. Not *poetry.*`),t===`sit`&&(e.trust(`marigold`),await e.play(`[sit house:parlourSeat2]
[wait 2]
[do marigold away]
[wait 1.4]
> It lasts nearly a minute. It is the best minute of the week.`)),await e.play(`marigold(wry): I was only thinking. It's a pity that old Primrose didn't go as well. *Prancing* to the fiddle, with her turban coming down.
          > She's making a joke. It's how she holds on to the side of the boat. You know that. You've known it for twenty-seven years.
          [pose me stand]
          me(cross): You laugh! She's *gone,* and you can sit there and laugh! It's a bit of that fruit you want! I'd like to ram it down your throat, and see you *feel* something!
          [emo marigold afraid]
          [wait 1.4]
          ~ I didn't say that. That wasn't me.
          marigold(stiff): Thank you. I think I'll sit by myself.`),e.unease(.35),e.set(`quarrelled`)},hempie:async e=>{if(!e.has(`quarrelled`))return e.play(`hempie: Not now, I'm counting. And your wife's by herself down there.`);await e.play(`
          [hold hempie stocking]
          [do hempie work]
          hempie: You'll be wanting those stockings.
          me: I expect I shall go barefoot, Hempie. Like the poor.
          hempie: You say that every time. Fifty years.
          > The fire's purring. There is something new on her shelf. There's something new over the mantelpiece as well, and it catches the light.
          me: Where did those come from?
          hempie: My brother's. God rest him. They've broken up the old house. The shells were always in the window, and *that* was over the door, and my grandfather before him. We used to say they came from beyond the hills. In a whisper, like.
          me: Hempie. That's a gold horseshoe.
          hempie: Aye. We thought he must have been going at a fair lick.`),e.insight(`lore`,`horseshoe`),await e.talk({them:{t:`You’re not afraid of them. Of *any* of it`,d:`hempie: What'd I be afraid of? A good stomach can digest anything, it's only you gentry that's delicate. My granny used to say there's no clock like the sun and no calendar like the stars. If you watch time long enough with his clothes off, he's as quiet as an old ox. It's only when you go dressing him up that he frightens you.`},pru:{t:`I said something to Marigold`,d:`hempie: I heard. They heard you in the Dawl. She'll keep. She's only a Vigil, but she'll keep.`}},{tell:{t:`Tell her about the Note`}}),await e.play(`
          [do me weep]
          [do hempie hand me]
          > You haven't cried since you were eleven. It comes up like something with roots.
          me(sad): I heard a thing, Hempie. When I was a lad. In the attic. One note, on an old lute. And I've been frightened every day since. I've been frightened for *thirty years.* I count things. I say the names of the streets. I've had it all, the house and the ships and the children, I've had it in my *hands,* and I've been so afraid of losing it that I never… And now I have.
          [lay hempie 7.86,.02,-3.9,.7]
          [wait 0.8]
          > She puts down the stocking, which she has never been known to do.
          [do hempie pat me]
          hempie(tender): There. There, my lamb. Thirty years! And never said.`),await e.ask({sing:`“Sing to me, Hempie. As you used to.”`}),await e.play(`
          hempie: What'll it be?
          [music hempiesong]
          [wait 2]
          > *When Aubrey did live there lived no poor…* It's *Columbine.* Everybody's singing it in the streets that month. She has it slow, and rather flat, with her eyes on the darning.
          [wait 3]
          ~ Here it comes. I can hear it, underneath, like somebody on the stair.
          [note 0.5]
          [wait 4]
          ~ …
          ~ It's only sad.
          > That's all it is. It always was. It comes up into the room, and looks at you, and sits down by the fire.
          [unease -1]
          [wait 1.5]
          me: Hempie. It's *beautiful.*
          hempie: Well, of course it is. Keep still, you're on my wool.`),e.set(`note_open`),e.insight(`note`,`hempie_song`),e.insight(`note`,`told_someone`),e.insight(`note`,`heard_it_out`),e.trust(`hempie`,2),await e.play(`[music none]
~ I've been standing with my back to a door for thirty years, and there was only somebody singing behind it.`)}},use:{shells:c,horseshoe:e=>e.play(`> Pure gold, and worn on one side. Whoever rode him leaned to the left.`),mending:s}},{id:`a2_brosie`,act:2,hour:20.2,c:`XI`,goal:`Go and make it up with Ambrose`,mark:`${n}:honeysuckle`,journal:`I asked Hempie on the stairs if she'd left the chapel door open. She has not set foot up there since the spring.

*That's odd,* I said. And then I found I had my cloak on. It's a remarkable thing to have an appetite. I'm going to see Ambrose. I am going to do something. I don't yet know what, but I can see it quite plainly, like a white road with the moon on it.`,cast:{ambrose:{at:`honeysuckle:visitor`},jessamine:{at:`honeysuckle:window`},hempie:{at:`${t}:hempie`},marigold:{at:`${e}:parlourSeat`,emo:`sad`},leer:{at:`${n}:laneA`}},need:[`made_up`],talk:{marigold:async e=>{await e.play(`me: I'm sorry, Goldie.
marigold(sad): Yes. I know.
[do me pair marigold]
> She holds up one hand without looking round. You take it.`),e.has(`goldie`)||(e.set(`goldie`),e.trust(`marigold`,2))},hempie:e=>e.play(`hempie: Him and you, fighting over who had the donkey. I had to bang your heads together. Do I have to come out in my nightcap?`),leer:e=>e.play(`[do leer tip]
> The Doctor is out walking. He raises his hat. He looks from you to the Honeysuckles' gate and back, and he doesn't look pleased at all.`),ambrose:async e=>{await e.play(`
          [place me 5.5,2.7,3.14]
          [place ambrose 1.4,1,1.57]
          [cam 7.3 1.75 3.2 4.6 1.35 1]
          [walk ambrose 3,1 5.2,1.3]
          [do ambrose collar]
          [do me collar]
          > He has come out to you himself. You've both got something prepared. It is quite clear that neither of you can remember a word of it.
          [wait 1]
          ambrose: Hrm.
          me: Brosie.
          ambrose(shy): I've got in a new cask of the flower-in-amber. I thought somebody ought to… It wants somebody with a palate.
          me: I've got a palate.
          [do me shakehands ambrose]
          > You shake hands. It goes on for some time. It'd be awkward to be the one to stop.
          ambrose(sad): No news of mine. Nor of yours?
          me: No.
          ambrose: I'll tell you what I think, Nat. I think they're dead. And if I catch the man that did it I will hang him with my own garters. That's all I've got left to look forward to. I find it's quite a lot.`);let t=await e.ask({alive:`“They’re not dead. They’re *there.*”`,hang:`“I’ll hold the ladder.”`,sorry:`“I should have told you about Ranulph.”`});t===`alive`&&(e.insight(`note`,`there`),await e.play(`ambrose(uneasy): Don't. A man can get used to dead.`)),t===`hang`&&await e.play(`ambrose(happy): You'll fall off it.`),t===`sorry`&&(e.trust(`ambrose`,2),await e.play(`ambrose: Yes. You should. I'd have shouted. …I'd have come round, though, in the morning.`)),await e.play(`
          me: Two Yeomen on every gate. Search everything. Every hay-cart, every flour-sack, every hearse if need be—
          ambrose: Not *hearses,* Nat. There's such a thing as decency.
          me: Patrol the West Road. A camp at the foot of the hills, to watch them. And I want to *know* people. Who came, and when, and from where.
          ambrose: The Senate won't care for it.
          me: They'll do it if *you* say it's in the constitution.
          ambrose: Is it?
          me(happy): It will be by the time you've finished saying it.
          [fade out]
          [set made_up]
          [wait 0.6]`)}}}];async function o(e){if(!e.has(`chase_done`)||e.has(`coffin_seen`))return;await e.play(`
    [fade out]
    [gone moonlove]
    [sfx bell]
    [cam -141 2.1 62.4 -151 1.2 59]
    [show funeral]
    [fade in]
    [do me down]
    > And there you lose her. A funeral is coming in at the West Gate. A farmer from up-country, by the look of it, bound for the Fields of Grammary. You can't barge through a funeral. You bow your head, and stand, and your heart is trying to get out through your ears.
    [wait 1]
    > It goes by very slowly. The mourners have their hoods up. One of them has gold in his ears.
    ~ What's that on the cobbles?
    > It is dripping. Between the boards, at the corner. Red, and rather thick.
    [wait 1]
    ~ Do they do that? Can they *do* that?`),e.clue(`bleeding_coffin`),e.unease(.1);let t=await e.ask({stop:`Stop them`,respect:`Let them pass`,dip:`[Notice 1] Look at the stain`});t===`stop`&&await e.play(`[do me halt]
> You put out a hand. The one with the ear-rings looks at you, quite politely, until you take it back.`),t===`dip`&&(e.insight(`notice`,`stain_smell`),await e.play(`[do me stoop]
> You stoop, as if for something you had dropped. It smells of… summer. You'd never thought they would smell of summer.`)),t===`respect`&&await e.play(`[do me bend]
> They bow to you. They've beautiful manners, for farmers.`),await e.play(`
    [fade out]
    [hide funeral]
    [fade in]
    [do me -]
    > When the road is clear a man in a gig calls down that he passed her, beyond the turnpike. *Going like the wind, your honour. Due west. I spoke to her. She never turned her head.*
    me(cross): Saddle the bays. All three. Get after her! And you may tell Miss Primrose Crabapple that I am coming to *call.*
    [fade out]
    [set coffin_seen]
    [wait 0.5]`)}async function s(e){if(e.knows(`luke_letter1`)||e.d.stage.act<2)return e.play(`> Stockings. All yours.`);if(e.rank(`notice`)<2)return e.play(`> Stockings. All yours. There is some paper under them, for the moth.`);await e.play(`> Stockings, all yours. And under them, folded small, a letter in Luke Hempen's round hand. She's put a darning-egg on top of it.
~ She *hid* this from me.`),await e.doc(`luke1`),e.clue(`luke_letter1`)}async function c(e){await e.play(`[hold me shell]
[do me ear]
> Thin as a moth's wing, and the colours aren't the colours of shells. You hold one to your ear.
~ There's no sea in it. There is somebody not talking.`),e.holds(`shell`)||await e.ask({take:`Ask her for one`,no:`Put it back`})===`take`&&(await e.play(`hempie: Take it. It was never any company.`),e.give(`shell`),e.insight(`note`,`shell`))}export{s as n,a as t};