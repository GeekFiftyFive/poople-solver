# Poople Solver 💩

A small command line application to solve questions from [poople.io](https://poople.io), where the aim is to get from a given 4 letter word to the word "POOP" by changing one letter at a time.

This is not a serious application, it was created so I could learn a bit about graph databases :^). Cheating at games ruins the spirit of them 😉

## Prerequisites

Requires an installation of `node`, `npm` and `docker`.

First install the dependencies:

```
npm i
```

Then run the Postgres container, there is a `docker-compose.yml` file that defines the configuration for a Postgres installation with pg routing configured.

This can be run using:

```
docker compose up -d
```

Next we need to seed the database:

```
npm run migrate
npm run build-db
```

Now we should be ready to solve some poop 💩

## Usage

At present, there is no build process or npm linking for this project, it is only configured to be run via `ts-node`.

Run the following:

```
npm start -- <word> [target]
```

Where `word` is the starting word, and `target` is an optional override for POOP.

## Examples

### Path to POOP

```
npm start -- aims

Solution to get from AIMS to POOP
Minimum number of guesses required: 6
One possible optimal route:
AIMS-->DIMS-->DIME-->DOME-->POME-->POMP-->POOP
```

### Path to Something Else

```
npm start -- quit baud

Solution to get from QUIT to BAUD
Minimum number of guesses required: 7
One possible optimal route:
QUIT-->SUIT-->SKIT-->SKID-->SAID-->LAID-->LAUD-->BAUD
```
