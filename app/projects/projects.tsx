import InlineLink from '../components/inline-link'

// To add a project: add an entry here and drop a 64×64 logo in public/projects/.
// `play` links can point at a game hosted in public/play/ or at any external URL.

export type Project = {
  name: string
  logo: string
  play?: string
  github?: string
  year?: string
  description: React.ReactNode
}

export const projects: Project[] = [
  {
    name: 'Superghost',
    logo: '/projects/superghost-logo.svg',
    play: '/play/superghost/',
    github: 'https://github.com/ericoch/SuperGhost',
    description: (
      <>
        The word game Superghost, playable against a friend or against the
        computer at four difficulty levels. The computer solves the game by
        memoised search over the ENABLE dictionary: with a four-letter minimum,
        the second player wins with perfect play, which takes about half a
        million positions to prove.
      </>
    ),
  },
  {
    name: 'Phylo',
    logo: '/projects/phylo-logo.svg',
    play: '/play/phylo/',
    github: 'https://github.com/ericoch/personal-projects/tree/main/PhyloTree',
    description: (
      <>
        Guessing game on the tree of life. A hidden species is picked by a random
        walk down the tree, and each guess reveals the smallest clade it shares
        with the target, so you work down from Mammalia to Felidae to the answer.
        Built on the{' '}
        <InlineLink href="https://tree.opentreeoflife.org/">Open Tree of Life</InlineLink>,
        GBIF and OneZoom APIs.
      </>
    ),
  },
  {
    name: 'Codenames AI',
    logo: '/projects/codenames-ai-logo.svg',
    github: 'https://github.com/ericoch/CS72FinalProject',
    year: '2022',
    description: (
      <>
        Team final project for a Dartmouth computer science course. We built
        GPT-3 and fastText players for the{' '}
        <InlineLink href="https://sites.google.com/view/the-codenames-ai-competition/home">
          Codenames AI Competition
        </InlineLink>{' '}
        framework, then a round-robin harness to play every clue-giver against
        every guesser (word2vec, GloVe, WordNet and GPT-3) and measure how well
        bots built on different models of meaning understand each other.
      </>
    ),
  },
]
