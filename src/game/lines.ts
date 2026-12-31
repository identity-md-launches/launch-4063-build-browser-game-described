// What Bob says. Always kind, never a rule. Shown as captions.

export type Cue =
  | 'welcome' | 'back' | 'dip' | 'mixed' | 'spruce' | 'maple' | 'birch' | 'cloud' | 'mountain' | 'cabin' | 'flowers' | 'afloat' | 'misty'
  | 'wash' | 'squirrel' | 'fed' | 'deer' | 'sit' | 'hello' | 'quiet' | 'outside' | 'noon' | 'late' | 'sunset' | 'hang' | 'blank'
  | 'drop' | 'gather' | 'empty' | 'planted' | 'rain' | 'rainbow' | 'bloom' | 'aim' | 'mist' | 'sprinkle' | 'sprout';

const LINES: Record<Cue, string[]> = {
  welcome: ['Hello, friend. Come on in. The light is lovely this morning, and that canvas is all yours.'],
  back: ['Good to see you again. Same window, brand new day. What shall we put out there?', 'There you are. I hung your last one up. Shall we make it some company?'],
  dip: ['A little paint goes a long way. Add another colour if you feel like it.', 'That is a fine colour to start with. Now find a spot on the canvas that wants it.'],
  mixed: ['Look at that. You made a colour nobody has used before.', 'Two colours sat down together and got along. That is all mixing is.', 'I would hang a whole wall in that colour.'],
  spruce: ['There he is. An evergreen, standing up straight in your valley.', 'A tree gets lonely. Give him a neighbour whenever you like.', 'Hold the brush there a little longer and he grows up tall.'],
  maple: ['Oh, that one has autumn in it already. Warm paint makes a round, leafy tree.', 'I can almost hear the leaves on that one.'],
  birch: ['A pale birch. Those are the trees that catch the light first.', 'Soft and silvery. He looks shy. I like him.'],
  cloud: ['Clouds have the easiest job in the world. They just float along.', 'Let that one drift. It knows where it is going.', 'Big, soft and in no hurry. Just like the afternoon.'],
  mountain: ['Now that is a mountain. He has been waiting out there all night for you.', 'Every valley likes something big to lean on.'],
  cabin: ['Somebody lives there now. Look, they have lit the stove.', 'A small house and a warm window. That is plenty.'],
  flowers: ['Flowers do not need a reason. Put them anywhere.', 'The meadow is wearing its good clothes today.'],
  afloat: ['Out on the water? Then it gets an island. There are no mistakes here.'],
  misty: ['No paint on the brush, so you made mist. I call that a discovery.', 'Pale as morning. Leave it. It is lovely.'],
  wash: ['Swish it round, shake it off. A clean brush is a new idea.', 'Best part of the job, that.', 'All clean. Now it can be any colour in the world.'],
  squirrel: ['We have company on the sill. There are acorns in the bowl, if you have a minute.', 'He is back. Hungry little fella. He plants what he does not eat, you know.', 'Look who is back at the window.'],
  fed: ['You have made a friend for life.', 'Listen to that. Happiest sound in the cabin.', 'He will tell all the others about you.'],
  deer: ['Hush a moment. A deer has come out to see your trees.'],
  sit: ['Good idea. Put your feet up and let the day go by.'],
  hello: ['It is good to have somebody to paint with.', 'You are doing fine. Better than fine.', 'If your arm gets tired, that chair by the window is a good one.', 'I start in one corner and see where it wants to go. No plan at all.', 'Yellow in the blue makes green. White in anything makes morning.'],
  quiet: ['Take all the time you like. The valley is not going anywhere.', 'Sometimes I just stand here and look. That counts as painting.', 'There is no wrong place to put a tree.', 'If it surprises you, keep it.', 'You can walk out among them, you know. The door is open.', 'Try a bit of white in that. See how soft it goes.', 'Your painting is your own country. You decide who lives there.'],
  outside: ['Go on, have a walk. You made all this.'],
  noon: ['Half the day still to come. No rush at all.'],
  late: ['The light is going gold. Good time for one more thing.'],
  sunset: ['There goes the sun. Let us find a place on the wall for that painting.'],
  hang: ['Look at that. Somebody ought to be proud, and I think it is both of us.'],
  drop: ['Did you hear that? One of your trees just let go of an acorn. Look for the glint out there.', 'Another acorn down in the grass. Trees are generous like that.'],
  gather: ['There you go. Pop it in your pocket; it will be in the bowl when you get back.', 'Good eye. That squirrel is going to love you.', 'One more for the bowl.'],
  empty: ['The bowl is empty. Your trees drop acorns out in the valley, if you fancy a walk.'],
  planted: ['Look out there. He buried it, and up comes a brand new tree. A tree you never painted.', 'He planted another. Pretty soon the whole valley will be his garden.', 'That is how forests happen. One acorn at a time.'],
  rain: ['Hear that on the roof? Those clouds you painted are watering everything.', 'A little rain. The trees have been waiting for this all morning.'],
  rainbow: ['Look at that. A rainbow over your valley. You earned that one.'],
  bloom: ['The rain woke up the wildflowers. Every one of them is out there because of your clouds.'],
  sprinkle: ['Just a sprinkle. A few painted clouds and the rain comes properly.'],
  sprout: ['Even a little rain wakes a few wildflowers. Look out there.'],
  aim: ['Well, look at you go.', 'That is a fine thing to have done today.', 'I knew you had that in you.'],
  mist: ['Morning mist. It will burn off. Everything shows itself in its own time.'],
  blank: ['A quiet sky and an empty meadow. That is a painting too.'],
};

const order = new Map<Cue, number>();

/** The next line for a cue. Each cue goes round its own lines in turn. */
export function line(cue: Cue, start = 0): string {
  const next = order.get(cue) ?? start;
  order.set(cue, next + 1);
  const lines = LINES[cue];
  return lines[next % lines.length];
}

export const count = (cue: Cue): number => LINES[cue].length;
