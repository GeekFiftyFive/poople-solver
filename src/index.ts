import knex from "knex";
import knexFile from "../knexfile";

const word = process.argv[2]?.toUpperCase();
const target = process.argv[3]?.toUpperCase() ?? "POOP";

const getIdForWord = async (word: string, db: knex.Knex) => {
  const records = await db("words").where({ word });

  if (!records || records.length === 0) {
    throw new Error(`Word ${word} not found`);
  }

  return records[0].id;
};

const getRoute = async (word: string, target: string, db: knex.Knex) => {
  const sourceId = await getIdForWord(word, db);
  const targetId = await getIdForWord(target, db);

  const rawResult = await db.raw(
    `
    with route as
    (
    select
    	*
    from
    	pgr_dijkstra('select id, source, target, 1 as cost from edges', CAST(:sourceId AS INTEGER), CAST(:targetId AS INTEGER)))
    select
    	words.word
    from
    	route
    join words on
    	route.node = words.id;
    `,
    { sourceId, targetId },
  );

  const route = (rawResult as { rows: { word: string }[] }).rows.map(
    (node) => node.word,
  );
  return route;
};

const main = async () => {
  if (!word) {
    console.error("Usage: poople-solver <word> [target]");
    process.exit(1);
  }

  if (word.length !== 4 || target.length !== 4) {
    console.error("Invalid input: Words must be 4 characters long");
    process.exit(1);
  }

  if (word === target) {
    console.error("Invalid input: Word cannot be the same as target");
    process.exit(1);
  }

  const db = knex(knexFile);

  try {
    const route = await getRoute(word, target, db);

    console.log(`Solution to get from ${word} to ${target}`);
    console.log(`Minimum number of guesses required: ${route.length - 1}`);
    console.log("One possible optimal route:");
    route.forEach((word, idx) => {
      process.stdout.write(word);
      if (idx !== route.length - 1) {
        process.stdout.write("-->");
      }
    });
    process.stdout.write("\n");
  } finally {
    await db.destroy();
  }
};

main();
