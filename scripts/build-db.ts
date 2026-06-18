import knex from "knex";
import knexFile from "../knexfile";
import wordlist from "../wordlist.json";

const isOneAway = (word: string, candidate: string) => {
  let differences = 0;
  for (let i = 0; i < 4; i++) {
    if (word.charAt(i) !== candidate.charAt(i)) {
      differences++;
    }
  }

  return differences === 1;
};

const getIdForWord = async (word: string, db: knex.Knex) => {
  const records = await db("words").where({ word });

  if (!records || records.length === 0) {
    throw new Error(`Word ${word} not found`);
  }

  return records[0].id;
};

const main = async () => {
  const db = knex(knexFile);

  try {
    await db.raw("DELETE FROM words");
    await db.raw("DELETE FROM edges");

    // TODO: this could be done in bulk
    for (const word of wordlist) {
      await db("words").insert({ word });
    }

    for (const word of wordlist) {
      const wordId = await getIdForWord(word, db);

      for (const candidate of wordlist) {
        if (!isOneAway(word, candidate)) {
          continue;
        }

        const candidateId = await getIdForWord(candidate, db);

        await db("edges").insert({ source: wordId, target: candidateId });
      }
    }
  } finally {
    await db.destroy();
  }
};

main();
