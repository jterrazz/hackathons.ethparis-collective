# ethparis-collective

## Run the local checks

Use Node.js 24 and npm 11 in an isolated checkout. The 2019 wallet providers
and networks are obsolete. The Truffle and Web3 trees still have advisories.
Keep real accounts, private keys and funds out of this demo.

Use separate checkouts for npm and Yarn Classic. Even `npm ci` with
npm 11.21.3 rewrites the Yarn locks. For a Yarn install, start from the
tracked locks and run `yarn install --frozen-lockfile --ignore-scripts`
in both this directory and `relayer`.

The dashboard uses Vue 3, Vue Router in hash mode, Vuex 4 and Bootstrap 5.
Keep the `/#/projects` and `/#/new-project` links working. Playwright checks
the active and finished countdowns, both links and browser history without
an injected wallet. Both install roots use UUID 14 with Node.js 24.

The local `compat/decode-uri` adapters let CommonJS callers use the default
export of [decode-uri-component 0.5.1](https://github.com/advisories/GHSA-qr28-fpjm-wq7f).
The registry supplies the decoder. Each install root that needs the adapter
contains its own copy so it can still be installed on its own. Remove it once
the callers accept the module directly.

The `compat/dom` adapter keeps the older selectors working with
[domutils 4.1.2](https://github.com/fb55/domutils). It takes the node checks
from domhandler and uses the native array search for `findOneChild`.
Remove the adapter when the selectors support domutils 4 directly.

The HTTP clients use the [Cypress fork of request](https://github.com/cypress-io/request)
under the original module name. Both package managers resolve the same fork
and CSS selector parser. Keep the two sets of overrides in sync when changing
the app or the relayer.

Truffle DB uses two local adapters for [Apollo Server 6](https://www.apollographql.com/docs/apollo-server/migration)
and GraphQL 17. [The executor](compat/execute/index.js) maps Truffle's positional
arguments to a single options object. [The server](compat/apollo/index.js) passes the
workspace to each request and returns the single result Truffle expects.
Remove these adapters when the project no longer needs the older Truffle API.
The [database tests](compat/truffle.test.cjs) use memory and a temporary loopback port.

PouchDB 9 uses Level 7 so the native LevelDOWN driver loads on Apple silicon
with install scripts disabled. Keep this demo offline.

Truffle uses the unbundled Ganache Core from the Ganache 7.9.2 release.
This lets both package managers update its transitive dependencies.

```bash
npm ci --ignore-scripts
npm --prefix relayer ci --ignore-scripts
npx playwright install chromium --only-shell
npm run lint
npm run test:truffle-db
npm --prefix relayer test
npm test
```

The browser build compiles the original contracts offline with Solidity
0.5.17. Its separate configuration keeps the Byzantium instruction set
and 200 optimizer runs used by 0.5.2. The compiler changes the bytecode.
The historical deployment configuration still specifies 0.5.2.
Playwright renders the footer and navigates the built app with external
requests blocked. A compatibility test checks project identifiers against
the original client. The relayer check parses the source without starting it.
Contract transactions and deployment are outside these tests.

## Inspiration

The crypto ecosystem is famous for innovative crowdfunding mechanisms like ICOs and newer alternatives like GitCoin Grants. However, funding decisions are done on an individual level: this means that most of the times the community disperses its resources into many little trickles.

We decided to create Collective because we believe that pooling and coordination can make for a much more effective funding strategy.

This is possible thanks to crypto economics and technologies. The Collective crowdfunding platform incentivizes early and long-term commitment of investors in return for valuable voting rights, creating an ecosystem similar to a Token Curated Registry, where the value of the token is measured also by the influence it grants on the platform ecosystem.

## What it does

Collective is a crowdfunding platform for the crypto ecosystem. It is a web app with an intuitive, Reddit-like UI. The CVTs are minted according to a Token Bonding Curve: early investors benefit from a lower price, and the price of the CVT is linked to the total supply.

Users in search of funding can submit a project to which supporters can send CVT. At the end of a predetermined time period the total funds pool gets redistributed to the best projects. Then the users can reconvert the CVT to the original DAI token to make their project real.

The funding distribution protocol rewards projects that were able to concentrate CVT, redirecting to them the small pledges given to other projects. Our goal is to concentrate the funding to a limited number of worthy proposals.
 This number depends on the total funding pool.

Funders can pledge monthly investments in DAI, paid out on a monthly basis. In return for their monthly pledge funders receive a CVT bonus that gets bigger as long as they keep funding the platform.

The CVT is a ERC20 token that can be transferred and traded on the open market. Investors can liquidate their CVT or choose to keep them to retain influence on the platform.

The characteristics of a Token Bonding Curve make it extremely costly to try to acquire the majority of the voting power (51% attack), since as the demand increases, so does the price. To avoid front-running attacks we implemented a maximum gas limit when minting and burning CVTs.

## How we built it

The central part of the project is the smart contract managing project creation and funding. We extended a Continuous Token based on Token Bonding Curves to create the Collective Voting Token (CVT). We integrated a recurring-payments-system smart contract (based on the EIP 1337 standard) to allow funders to subscribe to the platform and help creators with a long-term vision. We incentivize subscriptions by discounting the CVT price based on the user fidelity. The subscription transactions are executed by a relayer node.

The contracts are deployed on a SKALE sidechain. We benefit from SKALE's high-speed and low-cost transactions to improve the user experience. This is especially important for our use case because of the amount of data we manage and the resulting high costs we would have to sustain with a normal blockchain. Furthermore, the SKALE blockchain provides Collective with an integrated file-storage system that we employ as a decentralized database for the projects' data.

We take advantage of the Openzeppelin-solidity github repository.

The frontend is built with vuejs and web3, and the interaction with the blockchain is mediated by metamask.

## Challenges we ran into

The main challenge we faced has been the integration of the various smart contracts: the subscription layer mediates between the users and the CVT smart contract, allowing to schedule future recurring payments.

## Accomplishments that we're proud of

- Integrating a complex backend comprising many smart contracts in a very intuitive and simple user interface.
- Staying awake for 2 days

## What we learned

- Integration of vuejs and web3js in the frontend
- How to deploy and work with a SKALE side chain
- [Token Bonding Curves](https://blog.relevant.community/how-to-make-bonding-curves-for-continuous-token-models-3784653f8b17) and [Token Curated Registry](https://medium.com/@tokencuratedregistry/the-token-curated-registry-whitepaper-bd2fb29299d6)
- [Recurring transaction](https://github.com/gitcoinco/ERC-1337) and events scheduling in a smart contract

## What's next for Collective

Collective offers the tools to experiment with a novel approach to a complex problem: as a platform it can pool  and concentrate funds on worthy projects, like Ethereum Improvement Proposals. In the quest for fruitful fund allocation, it's comparable to the Moloch DAO. As a ERC20 token, it introduces a combination of novel concepts (e.g. Token Curated Registry, Token Bonding Curves, Subscriptions).

Our goal is to finish and deploy a working product in the next 6 months. In order to do this, we are going to extensively test and improve the smart contracts, with a particular focus on data privacy. To create the best possible user experience, we are going to fully exploit the SKALE side chain capabilities by removing the extra complexity layer introduced by metamask.

## Screens

![screen-0.png](./docs/screen-0.png)
![screen-1.png](./docs/screen-1.png)
![screen-2.png](./docs/screen-2.png)
