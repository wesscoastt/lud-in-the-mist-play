var e=`house`,t=`house_up`,n=`lud`,r=`environs`,i=`academy`,a=[{id:`a2_autumn`,act:2,title:`The Wind in the Crabapple Blossoms`,sub:`Act Two`,who:`nathaniel`,at:`${e}:garden`,hour:8.2,season:`autumn`,c:`VI`,goal:`Walk down the garden to the river`,mark:`${n}:river`,journal:`Ranulph's been at the farm all summer. Doctor Leer comes round every week to tell me how well he looks. I'd feel better if the boy told me himself.

My daughter Prunella's gone back to Miss Crabapple's Academy, the girls' school across the river. They've got a new dancing teacher. She says he's “heavenly”.

There are leaves floating down the river this morning, and they don't come from any tree I know.`,cast:{marigold:{at:`${e}:parlour`},hempie:{at:`${t}:hempie`,act:`tend`},pimple:{at:`${e}:hall`},stableboy:{at:`${n}:stableboy`}},need:[`use_dapple`],use:{dapple:e=>e.play(`[cam -83 g1.9 168.4 -78.5 -3 176.6]
        [do me down]
        > The river's full of red and yellow leaves. It's too early for that. None of the trees between here and the hills have turned yet.
        ~ The Dapple starts in Fairyland. Everybody knows that. It runs in under our town wall every day of the year, and we've never put a guard on it.
        [insight notice dapple_leaves]
        [clue law_disgrace]
        me: I'm going to go and see Ranulph. I'll go next month.
        ~ Except the Mayor isn't allowed to leave Lud. I looked it up. I'm ashamed to say I was relieved.
        [fade out]
        [wait 0.6]`),mending:s}},{id:`a2_moonlove`,act:2,who:`ambrose`,at:`${n}:honLawn`,hour:12.1,c:`VII`,goal:e=>e.has(`chase_done`)?`Get through the crowd at the West Gate`:`Catch Moonlove!`,mark:e=>e.has(`chase_done`)?`${n}:westgate`:null,journal:`*(I wasn't there for this part. Ambrose told me about it later. I've left out the bits he asked me to.)*

It was midday. He was on his lawn, with his pipe, thinking about the price of wine. His daughter was supposed to be at school.`,cast:{jessamine:{at:`${n}:honLawnB`,act:`sleep`},moonlove:{at:`${n}:honeysuckle`}},need:[`coffin_seen`],chase:{id:`moonlove`,path:[[-108,40],[-108.5,60],[-100,63],[-112,61],[-125,59],[-138,59],[-149,59]],speed:4.35,lose:34,done:`chase_done`},async start(e){await e.play(`
        [place me -104.6,30.5,2.6]
        [place moonlove -108,24,0.6]
        [emo moonlove afraid]
        [cam -107.6 1.7 33.6 -106 1.35 27]
        [act jessamine sleep]
        > Your wife's asleep in her chair, with the dog on her lap. You've got nothing to do until four o'clock.
        [walk moonlove -105.6,29 run]
        moonlove(afraid): *The horror of midday!*
        me: Moonlove? Why aren't you at— What have you done with your shoes?
        moonlove(afraid): The tune won't stop. It never stops! Break the fiddle. Oh, break it, somebody! Cut the strings and let me out!
        me(uneasy): There's no fiddle, darling. Look, it's only me. Come and sit down.
        moonlove(afraid): It's so light. I want the dark. I want the dark!
        [walk moonlove -108,40 run &]
        [wait 0.8]
        me(afraid): Moonlove! *MOONLOVE!*`),e.v.chase()},reach:{chaseEnd:o}},{id:`a2_academy`,act:2,who:`ambrose`,at:`${r}:academy`,hour:13.4,c:`VII`,goal:e=>e.has(`prunella_asked`)?`Leave the Academy`:`Get the truth out of Miss Crabapple`,mark:e=>e.has(`prunella_asked`)?`${i}:window`:`${i}:primrose`,cast:{primrose:{at:`${i}:primrose`,emo:`uneasy`},prunella:e=>e.has(`primrose_asked`)?{at:`${i}:prunella`,emo:`inspired`}:null,bess:{at:`${i}:kitchen`},duke:null},need:[`window_seen`],journal:`He sent three men after her on his best horses. Then he went to the school to find out what they'd done to her. He says he was perfectly calm. I've met three people who jumped into doorways to get out of his way.`,talk:{primrose:async e=>{if(e.has(`primrose_asked`))return e.play(`primrose(uneasy): I really couldn't say, Master Ambrose. The dear girls. They're so high-spirited.`);await e.play(`
          primrose(happy): Master Ambrose! What a— what an honour! And me in my second-best turban!
          [do primrose wipe]
          > She's been crying, and she's tried to cover it with powder.
          me(cross): My daughter's just run through the middle of Lud with no shoes on, screaming. What have you done to her?
          primrose(uneasy): Me? Nothing! It'll be the sun. It's so strong for the time of year. And dear Moonlove's so sensitive. So was the poor Duke. He never could stand the—
          me: What Duke, ma'am?
          primrose: Nobody! Nobody.`),await e.talk({dance:{t:`She said something about a fiddle`,d:`primrose: Oh, that's Professor Wisp! Our new dancing teacher. Such an artist. He says our girls have the lightest feet in Dorimare. Once they start, they simply… can't stop.`},bully:{t:`[Countenance 3] “Look at me. I’m a judge. Tell me the truth.”`,d:async e=>{e.insight(`countenance`,`primrose_break`),await e.play(`[do primrose down]
> She keeps smiling, but her chin's started to shake.
primrose(afraid): I only wanted them to have something beautiful in their lives. Just once. Before you married them all off.`)}}},{girl:{t:`Send me one of the other girls`}}),e.set(`primrose_asked`),await e.play(`primrose: Prunella! Prunella, my love! That's the Mayor's girl. She's Moonlove's best friend. She'll tell you there's nothing to worry about.
[place prunella 5.4,1.5,-1.57]
[emo prunella dreamy]
[walk prunella 3.2,1.5 1.4,1.2]
[turn prunella me]`)},bess:e=>e.play(`[do bess laugh]
> The cook, chopping onions. She's deaf, and she can't speak. She's laughing at you.`),prunella:async e=>{await e.play(`
          [do prunella away]
          > You saw her at Easter, and she was a picture of health. Now she's thin, and there's no colour in her face. She keeps looking past you.
          me: Prunella. You know me.
          prunella(dreamy): You're Master Ambrose. You think dragons are reptiles.
          me: Moonlove wanted somebody to cut the fiddle strings. What did she mean?
          prunella(afraid): She can't do that! She mustn't! We'd all… She can't do that.
          prunella(sly): Perhaps she's eaten fairy fruit.
          > She doesn't sound like herself. You've known her since the day she was born.`),e.set(`prunella_asked`),e.holds(`slipper`)&&await e.play(`~ I've got to get out of here before I break something. There's a draught. Who's left that window open?`)}},use:{slipper:async e=>{if(e.holds(`slipper`))return e.play(`> Wool, needles and pins. Nothing else.`);await e.play(`> A slipper she's halfway through embroidering, with a pattern of strawberries. The strawberries are purple.
        me: What is this?
        primrose(shy): Oh! That's private! It's for Doctor Leer's birthday!
        ~ That's no strawberry. Where has she seen a fruit that colour?
        [do primrose turban]
        [do me pocket]
        [hold me slipper]
        > While she's busy with her turban, you put it in your pocket. You've sent men to prison for less.`),e.give(`slipper`),e.clue(`slipper`)},garden_window:async e=>{if(!e.has(`prunella_asked`))return e.play(`> Miss Crabapple's garden. Apple trees and ivy, and blue spring flowers. In October.`);await e.play(`
          [cam -4.2 1.6 1.2 -4.2 1.45 6]
          [place duke -3.92,6.3,3.2]
          [show dukeghost]
          [music none]
          > There's somebody in the garden.
          > He's standing under the apple trees, dressed in green. He's got long red hair, and a hunchback, and he's carrying a skull under his arm the way you'd carry a hat.
          [wait 1.2]
          ~ I know that face. His portrait's in the Guild Hall. That's Duke Aubrey. He's been gone for two hundred years.
          [emo duke happy]
          [act duke bow]
          > He bows.
          [wait 1]
          [gone duke]
          [sfx laugh]`),e.clue(`duke_window`),e.unease(.2);let t=await e.ask({sun:`“It’s the sun. I’ve had too much sun.”`,law:`“By the Harvest of Souls.”`,look:`[Notice 1] Look at the grass`});t===`sun`&&await e.play(`~ Too much sun. I need to go home and lie down.`),t===`law`&&await e.play(`> It's an old family oath. You've said it all your life and never wondered what it meant. It means the dead.`),t===`look`&&await e.play(`> There's still dew on it, under the trees. There isn't a single footprint.`),await e.play(`~ I'm going to find out who did this, if I have to tear Lud apart. And I don't care who knows it.
[fade out]
[set window_seen]
[wait 0.6]`)}}},{id:`a2_bleed`,act:2,who:`ambrose`,at:`honeysuckle:hall`,hour:17.5,c:`VIII`,goal:`Talk to Doctor Leer, in your study`,mark:`honeysuckle:seat2`,journal:`When he got home, Doctor Leer was already there. The servants had sent for him, because Ambrose's wife was in hysterics. Leer had got her talking about weddings, and she was quite happy again.`,cast:{leer:{at:`honeysuckle:seat2`},jessamine:{at:`honeysuckle:window`}},need:[`leer_bled`],talk:{jessamine:e=>e.play(`jessamine(happy): The Doctor says we should think about Ranulph Chanticleer as a husband for Moonlove! He's only twelve, but it gives us time to plan.
me(tender): Yes, my dear.
jessamine: She'll be back by supper, won't she?
me: …Yes, my dear.`),leer:async e=>{await e.play(`
          [sit honeysuckle:seat]
          [hold leer glass]
          [hold me glass]
          leer: My poor friend. Not a word till you've drunk something.
          [do me drink]
          me: She was seen going west, and she wasn't slowing down. She'll be over the hills by dark. In Fairyland.
          leer(tender): Tell me everything.
          > You do. He's a good listener. You even tell him about the man in the garden.
          leer(sly): You imagined it, of course. Your eyes were playing tricks. It happens to the best of us!
          me: I found this.`),await e.play(`
          [emo leer afraid]
          [lay me -1.36,.76,-1.36]
          [wait 0.6]
          [hold me slipper]
          [do me offer]
          [wait 0.7]
          [lay me -.86,.76,-1.12,.6]
          > You put the slipper on the table.
          [wait 0.8]
          [do leer horror]
          > He goes white. Suddenly he looks old.
          me: She was making it for you. Is that fairy fruit?
          leer(tense): …What? Fairy fruit? No. Oh, no, no. It'll be something from overseas. She can't draw, poor woman.`),e.insight(`notice`,`leer_slipper_face`),await e.play(`
          leer: But since you've mentioned it… I'm surprised Nathaniel hasn't told you.
          me: Told me what?
          leer(sad): About his son. Ranulph ate it, last winter. It was one of the worst cases I've ever seen. I did what I could. Nathaniel's known for months.
          me(cross): He knew? He knew it was in the town, and he let me send my daughter to—
          leer: Captain Mumchance warned him, too. I shouldn't have said anything. I'm sure he has his reasons. Did he ever tell you if he'd tried it himself? When he was young?
          ~ I remember a night in an attic. He played one note on an old lute, and his face went white. Moonlove looked just like that today.`),e.clue(`leer_ate_fruit`),await e.play(`> But there's something else. That funeral at the West Gate. You can't stop thinking about it.`),await e.ask({ask:`“Leer. Do the dead bleed?”`}),await e.play(`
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
          > He jumps up. His glass is on the floor.
          leer(afraid): What do you mean? What do you mean by that? Who has been—
          me: I saw a coffin at the West Gate. It was dripping. It made me feel sick.
          [wait 1]
          [emo leer happy]
          leer(happy): A coffin! Oh! Oh, my dear sir!
          [walk leer -.62,-2.74]
          [turn leer -.62,-3.6]
          [do leer mantel]
          > He laughs until he has to hold on to the fireplace.
          leer: What a horrible question! No. Take it from a doctor, the dead don't bleed. The dead don't do anything. Good night!
          [leave leer 1.5,-.4 3.1,1 5.2,1.4 5.5,3.2 &]
          [wait 1.4]`),e.clue(`dead_bleed`),await e.play(`~ I've got to see Nat. Tonight.
[fade out]
[set leer_bled]
[wait 0.5]`)}}},{id:`a2_breach`,act:2,who:`nathaniel`,at:`${e}:parlour`,hour:20.4,c:`VIII`,goal:`Help Polydore catch the moth`,mark:`${e}:hearth`,journal:`I didn't know any of this yet. I was at home that evening, with friends round, and Ambrose came to the door.

We were chasing a moth. It's a stupid thing to remember.`,cast:{polydore:{at:`${e}:hearth`,act:`reach`},marigold:{at:`${e}:parlourSeat`},dreamsweet:{at:`${e}:parlourWin`}},need:[`breached`],talk:{marigold:e=>e.play(`marigold(happy): It's behind the clock, Nat! Quick!`),dreamsweet:e=>e.play(`dreamsweet: My husband takes this very seriously. I wish he'd take the accounts as seriously.`),polydore:async e=>{await e.play(`
          polydore(happy): There he goes! Look at the size of him! He's a stag, by the antlers on him!
          [cue moth]
          [cam -7.0 1.6 3.0 -9.6 1.9 5.6]
          me(happy): After him! He's making for the curtains!
          [sfx door]
          [place ambrose -1.7,3.6,-1.57]
          [cam -8.6 1.7 4.6 -4.0 1.4 3.0]
          [walk ambrose -3.6,3.6 -4.3,2.9]
          [turn me ambrose]
          marigold(happy): Ambrose! Just in time. Do the Honeysuckles—
          ambrose(cross): The curse of this country's fallen on you and me, Nat Chanticleer. And you're chasing moths.
          > In Lud, that word only ever means one thing. Your hands have gone cold.`),e.unease(.15),await e.play(`
          ambrose: My daughter's gone to Fairyland. They've been feeding her that filth at school. The same school yours is at! And you knew it was in the town. Your own boy was rotten with it, and you sent him off to the country and kept quiet!
          marigold(afraid): Prunella? Nat, what does he mean?
          me(afraid): Who told you that?
          ambrose: Then it's true.`);let t=await e.ask({truth:`“It’s true. I was ashamed.”`,hurt:`“You come into my house and call my son rotten?”`,leer:`“Leer told me the boy never touched it!”`});t===`truth`&&(e.set(`breach_honest`),e.trust(`ambrose`),await e.play(`ambrose(sad): Ashamed! You could have come to me, Nat. I'd have helped you.
me: Brosie—
ambrose(cross): She had no shoes on!`)),t===`hurt`&&await e.play(`ambrose: I'll call him what he is! And I'll call you what you are!
[do me jab]
[do ambrose jab]
me(cross): Say it, then!`),t===`leer`&&await e.play(`ambrose: Leer told me he was the worst case he'd ever seen, and that you knew all about it! One of you is lying!
~ Leer told me one thing and Ambrose another. That matters. I should think about that. I'm too angry to think.`),await e.play(`
          ambrose(cross): You know what the law says? A family shares nothing but its disgrace. That boy's disgrace is yours! And I saw your face that night in the attic, with that damned lute. I should have known then!
          me(cross): Get out! Get out of my house, you— you fat-headed old— you *Son of a Fairy!*
          [emo ambrose sad]
          [wait 1.2]
          [do ambrose hips]
          > It's the worst thing you can say to anyone in Lud. You've been friends for forty-four years.
          ambrose(stiff): Good night, Marigold. Polydore.
          [leave ambrose -3.5,3.6 -1.5,3.6 -.4,1]
          [sfx door]
          marigold(afraid): Nat. Where is Prunella?
          [fade out]
          [set breached]
          [wait 0.8]`)}}},{id:`a2_empty`,act:2,at:`${r}:academy`,hour:9,c:`IX`,set:[`pariah`],goal:e=>e.s.clues.danced_shoes&&e.s.clues.stained_sacks?`Ask Mother Tibbs what she saw`:`Search the Academy`,mark:e=>e.s.clues.danced_shoes&&e.s.clues.stained_sacks?`${i}:tibbs`:`${i}:loft`,journal:`Captain Mumchance took his men to the Academy to arrest the lot of them. There was nobody there.

The girls had all run away. They were seen dancing along the West Road, singing. A goatherd saw them go up into the hills, towards Fairyland. Prunella was with them.

I couldn't sit at home. I've come to see what I can find.`,cast:{mumchance:{at:`${i}:parlour`},tibbs:{at:`${i}:tibbs`,act:`dance`},bess:null,primrose:null},need:[`danced_shoes`,`stained_sacks`,`tibbs_heard`],talk:{mumchance:e=>e.play(`mumchance(uneasy): Your Worship. You shouldn't be here, sir. I've been over the whole place with a fine-tooth comb, if you'll pardon the expression.
        me: Where's Miss Crabapple?
        mumchance: Doctor Leer found her. She was down at the docks, crying, trying to get on a boat. He brought her in himself. She's locked up in the Guild Hall, in the comfortable cell. She's charged with buying silk. Fairy fruit, that is.
        mumchance: The Doctor doesn't blame you, sir. He's been telling everybody so.`),tibbs:async e=>{await e.play(`
          [place tibbs academy:tibbs]
          [pose tibbs kneel]
          [hold tibbs shoe]
          [do tibbs work]
          [turn me tibbs]
          > She's sitting on the kitchen floor, stroking a dancing shoe.
          tibbs(sad): All my pretty birds. I left the cage open. Off they flew.
          me: Where did they go, Mother Tibbs?
          tibbs(dreamy): Dancing day and night, day and night. Look at this poor shoe. It's hard on the feet, dancing on dreams.`);let t=await e.ask({who:`Who played the music?`,white:`“Did they eat something?”`,sit:`Sit down on the floor beside her`});t===`who`&&await e.play(`tibbs(happy): Old Portunus! He plays the fiddle for the man in the moon. He's been dead for years.`),t===`white`&&await e.play(`tibbs(happy): Fruit off the Milky Way. You have to shake the branch.`),t===`sit`&&(e.trust(`tibbs`),await e.play(`[pose me kneel]
[do tibbs lay me]
> She leans her head on your shoulder. She smells of soap.
tibbs(tender): Yours went last. She came back for her comb.`)),e.set(`tibbs_heard`)}},use:{shoes:async e=>{await e.play(`[cam 4.3 .95 -6.4 6.3 .12 -8.3]
> There's a pair of shoes under every bed. They were good shoes. Every pair's been danced to pieces.
> The smallest pair has *P.C.* inside, in Prunella's handwriting.`),e.clue(`danced_shoes`)},loft_sacks:async e=>{await e.play(`[place me -2.55,-8.5,-1.7]
[cam -3.5 1.5 -6.9 -4.0 .15 -8.8]
[do me look]
> Empty sacks, still damp. The stains are a colour you can't name.
~ They kept the fairy fruit up here, in sacks, with the apples. How do you get twelve sacks of it past the town gates?`),e.clue(`stained_sacks`)},loft_wall:e=>e.play(`[cam 4 1.4 -8.75 4 1.18 -9.9]
> People have carved their initials here for years. One set's new: **P. C. & E. L.**
~ P. C. could be Primrose Crabapple. So who's E. L.?`),slipper:e=>e.play(`> Wool and needles. She was making something small.`),garden_window:e=>e.play(`> An ordinary garden. There are blue spring flowers out, in October.`)},enter:{}},{id:`a2_pariah`,act:2,at:`${n}:westgate`,hour:11.5,c:`IX`,goal:e=>e.has(`use_puppets`)?`You need to be alone. Go up to the graveyard, the Fields of Grammary`:`Walk home through the town`,mark:e=>e.has(`use_puppets`)?`${n}:grammary`:`${n}:puppets`,journal:`Half the Senate had daughters at that school, and they all blame me. Nobody's said so. They just stop talking when I come in.

Even the clockmaker won't come to the house. He sent his apprentice.`,cast:{puppeteer:{at:`${n}:puppeteer`,act:`laugh`},rackabite:{at:`${n}:rackabite`},flack:{at:`${n}:flack`},rosie:{at:`${n}:prim`},tibbs:null,marigold:{at:`${e}:parlour`,emo:`sad`},apprentice:{at:`${e}:clock`,act:`tend`},hempie:{at:`${t}:hempie`}},need:[`chapel_ajar`],talk:{rackabite:e=>e.play(`rackabite(stiff): We're out of meat.
me: It's hanging behind you, Rackabite.
rackabite: We're out of it for you.
> His dog wags her tail at you. Nobody's told her yet.`),flack:e=>e.play(`flack(stiff): Ah. Chanticleer. I was just crossing the road.`),rosie:e=>e.play(`rosie(sly): Pa says he'd come himself, only he's careful whose house he's seen in.`),apprentice:async e=>{await e.play(`[do apprentice work]
> A tall young man in a neat black wig is winding your grandfather clock. When he's finished, he wipes his fingers, as if your house were dirty.
          apprentice(stiff): It's working, sir. For now.
          me: Is there something wrong with it?
          apprentice(stiff): It's not for me to say what a gentleman keeps in his clock, sir.`),e.rank(`notice`)>=2&&(e.insight(`notice`,`wig`),e.set(`saw_wig`),await e.play(`~ His wig's slipped on one side. And underneath, just there, by the ear, is that… no, he's turned away.`))},puppeteer:e=>e.play(`puppeteer(sly): Nothing personal, your Worship. It's what they're paying for.`),marigold:e=>e.play(`marigold(sad): Don't. If you talk about it, I'll be sick. I've been sick twice.`)},use:{puppets:async e=>{await e.play(`
        [place nathaniel -16.4,64.2,2.6]
        [show puppets]
        [cam -14.1 1.74 63.3 -13.55 1.54 59]
        > There's a crowd round the puppet show. The villain's got red hair, a fat stomach and a cockerel's tail. His name's *Nat Cock o' the Roost.* It's you.
        puppeteer(happy): “What's in the basket, Master Nat?” “Oh! Only papples and ares! Only papples and ares, from over the hill!” *(He gives one to a doll dressed as a schoolgirl. She spins round and round, and falls down flat.)*
        > One by one, they turn round and see you. The laughing stops.`);let t=await e.ask({clap:`Applaud`,leave:`Walk away`,speak:`“That one was my daughter.”`});t===`clap`&&(e.insight(`countenance`,`clapped`),await e.play(`[do me clap]
[do puppeteer bow]
> You clap until the puppet man has to take a bow. He won't look at you.`),e.set(`puppet_clap`)),t===`speak`&&(e.set(`puppet_spoke`),await e.play(`[cue puppets go]
[do puppeteer slump]
> A woman picks up her basket and leaves. Then they all do. The puppet man's left standing there with his hand in the doll.
puppeteer(shy): …I've got four children to feed, sir.`)),t===`leave`&&await e.play(`[cam -24.5 1.8 67.6 -15.5 1.45 61.6]
[walk me -20.4,66.4]
[sfx cock]
[crowd laugh 3]
> Behind you, somebody crows.`),await e.play(`[hide puppets]`),e.unease(.1)}},enter:{lud:async()=>{}},reach:{grammary:async e=>{e.has(`saw_ajar`)||(e.set(`saw_ajar`),await e.play(`~ It's quiet up here. Nobody here's going to say anything about me. They're all dead.
        > The wind's coming from the west. You can see the whole town, and both rivers.
        ~ Country people say the dead go to Fairyland, and work in the gardens there. I can't picture my father with a rake.
        > Something's knocking. It sounds like wood on stone.
        [cam -89.5 g1.8 -98.5 -95.4 g1.7 -104.2]
        [wait 1.5]
        ~ That's the door of our family chapel. Who's left it open?`),e.clue(`chapel_ajar`),e.set(`grammary_open`),await e.play(`[place me -92.9,-100.6,3.6]
[cam -90.6 g1.8 -101 -95.5 g1.5 -105.4]
[walk me -94.6,-104]
me: Hempie must have been here with the flowers.
[turn me -95.4,-105.3]
[do me tug]
[cue ajar]
[wait 1.3]
> You pull it shut. It doesn't creak. Somebody's oiled the hinges.`))}}},{id:`a2_song`,act:2,at:`${e}:front`,hour:18.6,c:`X`,goal:e=>e.has(`quarrelled`)?`Go up to Hempie`:`Marigold is in the parlour`,mark:n=>n.has(`quarrelled`)?`${t}:hempie`:`${e}:parlourSeat`,journal:`I thought of something kind to say to Marigold when I got home. I practised it all the way down the hill.`,cast:{marigold:{at:`${e}:parlourSeat`,emo:`sad`},hempie:{at:`${t}:hemSeat`,act:`tend`},apprentice:null,pimple:{at:`${e}:hall`}},need:[`note_open`],talk:{marigold:async e=>{if(e.has(`quarrelled`))return e.play(`marigold(stiff): Go away, Nat.`);await e.play(`> She's sitting by the fire. She looks very tired. For a moment she looks just the way she did when you first met her.`);let t=await e.ask({kiss:`Kiss the back of her neck`,song:`“*I’ll weave her a wreath of the flowers of grief…*”`,sit:`Sit down, and say nothing`});t===`kiss`&&await e.play(`[do me kiss marigold]
[wait 1.2]
[do marigold no]
marigold(cross): Don't. You know I hate that.`),t===`song`&&await e.play(`marigold(cross): Oh, for goodness' sake, Nat. Not poetry. Not now.`),t===`sit`&&(e.trust(`marigold`),await e.play(`[sit house:parlourSeat2]
[wait 2]
[do marigold away]
[wait 1.4]
> For nearly a minute she lets you.`)),await e.play(`marigold(wry): It's a pity old Primrose didn't go with them. Imagine it, prancing over the hills with her turban coming down.
          > She makes jokes when she's scared. You've been married for twenty-seven years. You know that.
          [pose me stand]
          me(cross): You're laughing? Our daughter's gone, and you can sit there and laugh? You're the one who should've eaten that fruit! I'd ram it down your throat myself, if it'd make you feel something!
          [emo marigold afraid]
          [wait 1.4]
          ~ Oh no. What did I just say?
          marigold(stiff): Thank you. I think I'll sit by myself.`),e.unease(.35),e.set(`quarrelled`)},hempie:async e=>{if(!e.has(`quarrelled`))return e.play(`hempie: Not now, I'm counting. And your wife's by herself down there.`);await e.play(`
          [hold hempie stocking]
          [do hempie work]
          hempie: You'll be wanting your stockings mended.
          me: Leave them. I'll go barefoot, like the poor.
          hempie: You've been saying that since you were six.
          > There's something new on her shelf, and something bright hanging over the fireplace.
          me: Where did those come from?
          hempie: My brother died, Nat, and they've cleared out the old farmhouse. That shell and that horseshoe were there in my grandfather's time. They came from over the hills. From Fairyland. We weren't supposed to tell the neighbours.
          me: Hempie, this horseshoe's solid gold.
          hempie: Aye. I always wondered who was riding.`),e.insight(`lore`,`horseshoe`),await e.talk({them:{t:`You’re not scared of fairies, are you?`,d:`hempie: Why would I be? My granny used to say there's no clock like the sun and no calendar like the stars. You rich folk are scared of time passing, so you hide it away in a fancy clock. Look it in the face, and it's as quiet as an old ox.`},pru:{t:`I said something to Marigold`,d:`hempie: I heard. The whole street heard. She'll forgive you. Say sorry, and mean it.`}},{tell:{t:`Tell her about the Note`}}),await e.play(`
          [do me weep]
          [do hempie hand me]
          > You haven't cried since you were a boy. You start now, and you can't stop.
          me(sad): I heard a noise once, Hempie. In the attic, when I was twenty. One note, on an old lute. And I've been scared every day since. Thirty years. I had the house, and Marigold, and the children, and I was so frightened of losing them that I never really… And now I've lost them.
          [lay hempie 7.86,.02,-3.9,.7]
          [wait 0.8]
          > She puts down her sewing.
          [do hempie pat me]
          hempie(tender): There. There, my lamb. Thirty years! And you never told anyone.`),await e.ask({sing:`“Sing to me, Hempie. Like you used to.”`}),await e.play(`
          hempie: What do you want?
          [music hempiesong]
          [wait 2]
          > *When Aubrey did live there lived no poor…* It's *Columbine.* The song Leer sang. She sings it slowly, a bit flat, and goes on with her sewing.
          [wait 3]
          ~ There it is. The Note. It's in the song. It's coming.
          [note 0.5]
          [wait 4]
          ~ …
          ~ Is that all it is? It's just sad. That's all. It's just a sad song.
          > She goes on to the second verse. You find you're looking forward to it.
          [unease -1]
          [wait 1.5]
          me: Hempie, it's beautiful.
          hempie: Well, of course it is. Keep still, you're sitting on my wool.`),e.set(`note_open`),e.insight(`note`,`hempie_song`),e.insight(`note`,`told_someone`),e.insight(`note`,`heard_it_out`),e.trust(`hempie`,2),await e.play(`[music none]
~ Thirty years. And I could have asked Hempie any time.`)}},use:{shells:c,horseshoe:e=>e.play(`> Solid gold, and worn down on one side. Somebody rode that horse a long way.`),mending:s}},{id:`a2_brosie`,act:2,hour:20.2,c:`XI`,goal:`Go and make peace with Ambrose`,mark:`${n}:honeysuckle`,journal:`I asked Hempie if she'd left the chapel door open. She hasn't been up there since the spring. So somebody else has.

It feels as if I've been asleep for a year. I keep thinking of a straight white road in the moonlight, going west. My children are at the other end of it. I'm going to do something about it, and I'm going to start with Ambrose. Also, I'm hungry. I haven't been hungry for a week.`,cast:{ambrose:{at:`honeysuckle:visitor`},jessamine:{at:`honeysuckle:window`},hempie:{at:`${t}:hempie`},marigold:{at:`${e}:parlourSeat`,emo:`sad`},leer:{at:`${n}:laneA`}},need:[`made_up`],talk:{marigold:async e=>{await e.play(`me: I'm sorry, Goldie.
marigold(sad): Yes. I know.
[do me pair marigold]
> She holds up one hand, without looking round, for you to take.`),e.has(`goldie`)||(e.set(`goldie`),e.trust(`marigold`,2))},hempie:e=>e.play(`hempie: You two used to fight over who got to ride the donkey. I had to bang your heads together. Do I have to do it again?`),leer:e=>e.play(`[do leer tip]
> The Doctor's out for a walk. He raises his hat. Then he sees you're heading for Ambrose's gate, and he stops smiling.`),ambrose:async e=>{await e.play(`
          [place me 5.5,2.7,3.14]
          [place ambrose 1.4,1,1.57]
          [cam 7.3 1.75 3.2 4.6 1.35 1]
          [walk ambrose 3,1 5.2,1.3]
          [do ambrose collar]
          [do me collar]
          > He's come to the door himself. You've both prepared a speech, and you've both forgotten it.
          [wait 1]
          ambrose: Hrm.
          me: Brosie.
          ambrose(shy): I've got a new barrel of wine in. I was thinking somebody should… It needs somebody who knows wine.
          me: I know wine.
          [do me shakehands ambrose]
          > You shake hands. Neither of you lets go for quite a while.
          ambrose(sad): No news of Moonlove. Have you heard anything about Prunella?
          me: No.
          ambrose: I think they're dead, Nat. And if I catch the man who did it, I'll hang him with my own hands. It's the only thing that gets me out of bed.`);let t=await e.ask({alive:`“They’re not dead. They’re over there.”`,hang:`“I’ll hold the ladder.”`,sorry:`“I should have told you about Ranulph.”`});t===`alive`&&(e.insight(`note`,`there`),await e.play(`ambrose(uneasy): Don't. A man can get used to dead.`)),t===`hang`&&await e.play(`ambrose(happy): You'd fall off it.`),t===`sorry`&&(e.trust(`ambrose`,2),await e.play(`ambrose: Yes. You should. I'd have shouted. But I'd have come round in the morning.`)),await e.play(`
          me: Then let's stop it. Two guards on every gate. Search everything that comes in. Every cart, every sack, every coffin if we have to—
          ambrose: Not coffins, Nat. You can't search a coffin.
          me: And patrol the West Road, and put a camp at the foot of the hills. If they're bringing the stuff in from Fairyland, that's the way they'll come.
          ambrose: The Senate won't like it.
          me: They'll do it if you tell them it's the law.
          ambrose: Is it?
          me(happy): It will be by the time you've finished.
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
    > You've lost her. There's a funeral coming in through the West Gate. Some farmer from the country, on his way to the graveyard. You can't push through a funeral. You stop, and bow your head, and try to get your breath back.
    [wait 1]
    > It goes past very slowly. The mourners have got their hoods up. One of them's wearing gold ear-rings.
    ~ What's that on the cobbles?
    > The coffin's dripping. It's something red.
    [wait 1]
    ~ Do they do that? Dead people? I'm sure they don't do that.`),e.clue(`bleeding_coffin`),e.unease(.1);let t=await e.ask({stop:`Stop them`,respect:`Let them pass`,dip:`[Notice 1] Look at the stain`});t===`stop`&&await e.play(`[do me halt]
> You hold up your hand. The one with the ear-rings looks at you until you put it down again.`),t===`dip`&&(e.insight(`notice`,`stain_smell`),await e.play(`[do me stoop]
> You bend down, as if you'd dropped something. It smells of strawberries.`)),t===`respect`&&await e.play(`[do me bend]
> They bow to you as they go by. They've got very good manners, for farmers.`),await e.play(`
    [fade out]
    [hide funeral]
    [fade in]
    [do me -]
    > When the road's clear, a man on a cart shouts to you that he passed her, a mile outside the town. *Running like the wind, sir. Going west. I called out to her. She never even looked round.*
    me(cross): Get my horses! All three! Go after her! And tell Miss Primrose Crabapple I'm coming to see her.
    [fade out]
    [set coffin_seen]
    [wait 0.5]`)}async function s(e){if(e.knows(`luke_letter1`)||e.d.stage.act<2)return e.play(`> Stockings. All yours.`);if(e.rank(`notice`)<2)return e.play(`> Stockings. All yours. There's some paper underneath them.`);await e.play(`> Stockings, all yours. Under them there's a letter, folded up small. It's Luke Hempen's writing.
~ She hid this from me.`),await e.doc(`luke1`),e.clue(`luke_letter1`)}async function c(e){await e.play(`[hold me shell]
[do me ear]
> You've never seen a shell this thin, or these colours. You hold one to your ear.
~ I can't hear the sea. It sounds more like a room with somebody in it, keeping quiet.`),e.holds(`shell`)||await e.ask({take:`Ask her for one`,no:`Put it back`})===`take`&&(await e.play(`hempie: Take it. It always gave me the creeps.`),e.give(`shell`),e.insight(`note`,`shell`))}export{s as n,a as t};